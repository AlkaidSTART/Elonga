import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { parseMetricsXlsx } from "./xlsx-import";

function loadFixture(): ArrayBuffer {
  const buffer = readFileSync(join(process.cwd(), "lib/fixtures/douyin-report.xlsx"));
  return buffer.buffer.slice(
    buffer.byteOffset,
    buffer.byteOffset + buffer.byteLength,
  ) as ArrayBuffer;
}

describe("parseMetricsXlsx", () => {
  it("reads a Douyin-style XLSX with title rows above the real header", async () => {
    const result = await parseMetricsXlsx(loadFixture(), "douyin");

    expect(result.detectedColumns).toEqual([
      "作品标题",
      "发布时间",
      "播放量",
      "点赞数",
      "评论数",
      "分享数",
      "作品链接",
    ]);
    expect(result.rows).toHaveLength(1);
    expect(result.rows[0]).toMatchObject({
      rowIndex: 3,
      title: "暖冬图书角公益记录",
      platform: "douyin",
      publishedUrl: "https://www.douyin.com/video/123",
      metrics: { views: 18600, likes: 1240, comments: 96, shares: 215 },
    });
    expect(result.rows[0].publishedAt?.startsWith("2026-11-18")).toBe(true);
  });

  it("rejects data that is not a valid XLSX archive", async () => {
    await expect(parseMetricsXlsx(new Uint8Array([1, 2, 3, 4]).buffer, "douyin")).rejects.toThrow();
  });
});
