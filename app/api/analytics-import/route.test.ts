import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { POST } from "@/app/api/analytics-import/route";

describe("POST /api/analytics-import", () => {
  it("parses JSON pasted CSV/TSV payload with default platform fallback", async () => {
    const req = new Request("http://localhost:3000/api/analytics-import", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: "作品标题\t播放量\t点赞数\n暖冬图书角公益记录\t1.5万\t820",
        defaultPlatform: "toutiao",
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.rows).toHaveLength(1);
    expect(data.rows[0]).toMatchObject({
      title: "暖冬图书角公益记录",
      platform: "toutiao",
      metrics: { views: 15000, likes: 820 },
    });
  });

  it("parses multipart/form-data CSV file upload", async () => {
    const formData = new FormData();
    const csvContent = "作品标题,平台,播放量,点赞数\n社区助老义诊回顾,抖音,9800,410";
    formData.append("file", new File([csvContent], "report.csv", { type: "text/csv" }));
    formData.append("defaultPlatform", "douyin");

    const req = new Request("http://localhost:3000/api/analytics-import", {
      method: "POST",
      body: formData,
    });

    const res = await POST(req);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.rows).toHaveLength(1);
    expect(data.rows[0]).toMatchObject({
      title: "社区助老义诊回顾",
      platform: "douyin",
      metrics: { views: 9800, likes: 410 },
    });
  });

  it("parses multipart/form-data XLSX upload from Douyin creator center", async () => {
    const workbook = readFileSync(join(process.cwd(), "lib/fixtures/douyin-report.xlsx"));
    const formData = new FormData();
    formData.append(
      "file",
      new File([new Uint8Array(workbook)], "douyin-report.xlsx", {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      }),
    );
    formData.append("defaultPlatform", "douyin");

    const req = new Request("http://localhost:3000/api/analytics-import", {
      method: "POST",
      body: formData,
    });

    const res = await POST(req);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.rows).toHaveLength(1);
    expect(data.rows[0]).toMatchObject({
      title: "暖冬图书角公益记录",
      platform: "douyin",
      metrics: { views: 18600, likes: 1240, comments: 96, shares: 215 },
    });
  });

  it("returns a clear error for legacy .xls uploads", async () => {
    const formData = new FormData();
    formData.append(
      "file",
      new File(["legacy"], "legacy.xls", { type: "application/vnd.ms-excel" }),
    );

    const req = new Request("http://localhost:3000/api/analytics-import", {
      method: "POST",
      body: formData,
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.error).toContain("另存为 .xlsx");
  });

  it("returns a clear error for a corrupted XLSX upload", async () => {
    const formData = new FormData();
    formData.append(
      "file",
      new File(["not-a-workbook"], "broken.xlsx", {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      }),
    );

    const req = new Request("http://localhost:3000/api/analytics-import", {
      method: "POST",
      body: formData,
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.error).toContain("无法解析 XLSX");
  });

  it("returns 400 when text payload is empty", async () => {
    const req = new Request("http://localhost:3000/api/analytics-import", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: "   " }),
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
  });
});
