import { NextResponse } from "next/server";
import { decodeCsvBuffer, parseMetricsCsv, type ParseMetricsCsvResult } from "@/lib/metrics-import";
import type { PlatformId } from "@/lib/platforms";
import { parseMetricsXlsx } from "@/lib/xlsx-import";

const VALID_PLATFORMS = new Set<PlatformId>(["douyin", "toutiao", "xiaohongshu", "wechat"]);
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB
const XLSX_MIME_TYPE = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

function resolveDefaultPlatform(raw: unknown): PlatformId {
  return VALID_PLATFORMS.has(raw as PlatformId) ? (raw as PlatformId) : "douyin";
}

function getFileExtension(fileName: string): string {
  return fileName.toLowerCase().split(".").pop() ?? "";
}

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") ?? "";
    let defaultPlatform: PlatformId = "douyin";
    let parsed: ParseMetricsCsvResult | null = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      defaultPlatform = resolveDefaultPlatform(formData.get("defaultPlatform"));
      const file = formData.get("file");

      if (!(file instanceof File)) {
        return NextResponse.json(
          { error: "请上传有效的 CSV、TSV 或 XLSX 报表文件" },
          { status: 400 },
        );
      }
      if (file.size === 0) {
        return NextResponse.json({ error: "上传的文件为空" }, { status: 400 });
      }
      if (file.size > MAX_UPLOAD_BYTES) {
        return NextResponse.json({ error: "报表文件大小不能超过 5MB" }, { status: 413 });
      }

      const extension = getFileExtension(file.name);
      if (extension === "xls") {
        return NextResponse.json(
          { error: "暂不支持旧版 .xls 文件，请在 Excel 或 WPS 中另存为 .xlsx 后重试" },
          { status: 400 },
        );
      }

      const buffer = await file.arrayBuffer();
      if (extension === "xlsx" || file.type === XLSX_MIME_TYPE) {
        try {
          parsed = await parseMetricsXlsx(buffer, defaultPlatform);
        } catch {
          return NextResponse.json(
            { error: "无法解析 XLSX 文件，请确认文件未损坏且由 Excel 2007 或更高版本生成" },
            { status: 400 },
          );
        }
      } else {
        parsed = parseMetricsCsv(decodeCsvBuffer(buffer), defaultPlatform);
      }
    } else {
      const body = (await req.json()) as { text?: string; defaultPlatform?: string };
      const rawText = typeof body.text === "string" ? body.text : "";
      defaultPlatform = resolveDefaultPlatform(body.defaultPlatform);

      if (!rawText.trim()) {
        return NextResponse.json({ error: "请提供需要解析的表格文本内容" }, { status: 400 });
      }
      if (rawText.length > MAX_UPLOAD_BYTES) {
        return NextResponse.json({ error: "表格内容过大，请控制在 5MB 以内" }, { status: 413 });
      }
      parsed = parseMetricsCsv(rawText, defaultPlatform);
    }

    if (!parsed) {
      return NextResponse.json({ error: "报表解析未产生结果，请重试" }, { status: 400 });
    }
    return NextResponse.json(parsed);
  } catch (err) {
    const message = err instanceof Error ? err.message : "未知错误";
    return NextResponse.json({ error: `解析报表失败: ${message}` }, { status: 500 });
  }
}
