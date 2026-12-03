import readXlsxFile from "read-excel-file/node";
import {
  findMetricsHeaderRowIndex,
  parseMetricsTable,
  type ParseMetricsCsvResult,
} from "./metrics-import";
import type { PlatformId } from "./platforms";

function formatCellValue(value: string | number | boolean | Date | null): string {
  if (value === null) return "";
  if (value instanceof Date) {
    const pad = (part: number) => String(part).padStart(2, "0");
    return `${value.getFullYear()}-${pad(value.getMonth() + 1)}-${pad(value.getDate())} ${pad(
      value.getHours(),
    )}:${pad(value.getMinutes())}:${pad(value.getSeconds())}`;
  }
  if (typeof value === "number") {
    return Number.isFinite(value) ? String(value) : "";
  }
  if (typeof value === "boolean") {
    return value ? "TRUE" : "FALSE";
  }
  return value.trim();
}

/**
 * Read every worksheet, then use the one with the largest recognized work table.
 * This avoids mistaking a cover/summary sheet for the detailed creator report.
 */
export async function parseMetricsXlsx(
  input: ArrayBuffer,
  defaultPlatform: PlatformId,
): Promise<ParseMetricsCsvResult> {
  const sheets = await readXlsxFile(input);

  const candidates = sheets.map(({ sheet, data }) => {
    const table = data.map((row) => row.map((cell) => formatCellValue(cell)));
    const headerRowIndex = findMetricsHeaderRowIndex(table);
    const parsed =
      headerRowIndex >= 0 ? parseMetricsTable(table, defaultPlatform, { headerRowIndex }) : null;

    return { sheet, table, headerRowIndex, parsed };
  });

  const recognized = candidates
    .filter((candidate) => candidate.parsed !== null)
    .sort((a, b) => {
      const rowDiff = (b.parsed?.rows.length ?? 0) - (a.parsed?.rows.length ?? 0);
      if (rowDiff !== 0) return rowDiff;
      return a.headerRowIndex - b.headerRowIndex;
    });

  const best = recognized[0];
  if (!best?.parsed) {
    return {
      rows: [],
      warnings: [
        "XLSX 中未识别到作品数据表头，请确认文件包含「作品标题」或「作品链接」等列，并保留至少一行数据。",
      ],
      detectedColumns: candidates[0]?.table[0] ?? [],
    };
  }

  return best.parsed;
}
