import type { AutoRedactCategory, DetectedRegion } from "@/lib/auto-redact";

export interface RawVisionRegion {
  category?: string;
  label?: string;
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  width?: number;
  height?: number;
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  xmin?: number;
  ymin?: number;
  xmax?: number;
  ymax?: number;
  bbox?: number[];
  bbox_2d?: number[];
  box_2d?: number[];
}

function extractJsonArrayCandidate(rawText: string): unknown[] | null {
  const trimmed = rawText.trim();
  if (!trimmed) return null;

  // 1. Try fenced code block first (```json ... ```)
  const fencedMatches = [...trimmed.matchAll(/```(?:json)?\s*([\s\S]*?)```/gi)];
  for (const match of fencedMatches) {
    const inner = match[1]?.trim();
    if (!inner) continue;
    try {
      const parsed = JSON.parse(inner);
      if (Array.isArray(parsed)) return parsed;
      if (parsed && typeof parsed === "object") {
        const obj = parsed as Record<string, unknown>;
        if (Array.isArray(obj.regions)) return obj.regions;
        if (Array.isArray(obj.items)) return obj.items;
        if (Array.isArray(obj.faces)) return obj.faces;
      }
    } catch {
      // Try next candidate
    }
  }

  // 2. Try direct JSON parse
  try {
    const parsed = JSON.parse(trimmed);
    if (Array.isArray(parsed)) return parsed;
    if (parsed && typeof parsed === "object") {
      const obj = parsed as Record<string, unknown>;
      if (Array.isArray(obj.regions)) return obj.regions;
      if (Array.isArray(obj.items)) return obj.items;
      if (Array.isArray(obj.faces)) return obj.faces;
    }
  } catch {
    // Fall through to bracket scanning
  }

  // 3. Scan for balanced top-level JSON array substring
  const startIdx = trimmed.indexOf("[");
  if (startIdx === -1) return null;

  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let i = startIdx; i < trimmed.length; i++) {
    const ch = trimmed[i];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (ch === "\\") {
      escaped = true;
      continue;
    }
    if (ch === '"') {
      inString = !inString;
      continue;
    }
    if (inString) continue;
    if (ch === "[") depth++;
    else if (ch === "]") {
      depth--;
      if (depth === 0) {
        const slice = trimmed.slice(startIdx, i + 1);
        try {
          const parsed = JSON.parse(slice);
          if (Array.isArray(parsed)) return parsed;
        } catch {
          return null;
        }
      }
    }
  }

  return null;
}

function isFiniteNum(v: unknown): v is number {
  return typeof v === "number" && Number.isFinite(v);
}

function extractRawBox(item: RawVisionRegion): { x: number; y: number; w: number; h: number } | null {
  // Format 1: { x, y, w, h } or { x, y, width, height }
  const wVal = isFiniteNum(item.w) ? item.w : isFiniteNum(item.width) ? item.width : null;
  const hVal = isFiniteNum(item.h) ? item.h : isFiniteNum(item.height) ? item.height : null;
  if (isFiniteNum(item.x) && isFiniteNum(item.y) && wVal !== null && hVal !== null) {
    if (wVal > 0 && hVal > 0) {
      return { x: item.x, y: item.y, w: wVal, h: hVal };
    }
  }

  // Format 2: { x1, y1, x2, y2 } or { xmin, ymin, xmax, ymax }
  const x1 = isFiniteNum(item.x1) ? item.x1 : isFiniteNum(item.xmin) ? item.xmin : null;
  const y1 = isFiniteNum(item.y1) ? item.y1 : isFiniteNum(item.ymin) ? item.ymin : null;
  const x2 = isFiniteNum(item.x2) ? item.x2 : isFiniteNum(item.xmax) ? item.xmax : null;
  const y2 = isFiniteNum(item.y2) ? item.y2 : isFiniteNum(item.ymax) ? item.ymax : null;
  if (x1 !== null && y1 !== null && x2 !== null && y2 !== null) {
    const w = x2 - x1;
    const h = y2 - y1;
    if (w > 0 && h > 0) {
      return { x: x1, y: y1, w, h };
    }
  }

  // Format 3: bbox_2d / bbox: [x1, y1, x2, y2] (common in Qwen-VL / Doubao)
  const arr = Array.isArray(item.bbox_2d)
    ? item.bbox_2d
    : Array.isArray(item.bbox)
      ? item.bbox
      : null;
  if (arr && arr.length === 4 && arr.every(isFiniteNum)) {
    const [ax1, ay1, ax2, ay2] = arr;
    const w = ax2 - ax1;
    const h = ay2 - ay1;
    if (w > 0 && h > 0) {
      return { x: ax1, y: ay1, w, h };
    }
  }

  // Format 4: box_2d: [ymin, xmin, ymax, xmax] (Gemini convention)
  if (Array.isArray(item.box_2d) && item.box_2d.length === 4 && item.box_2d.every(isFiniteNum)) {
    const [ymin, xmin, ymax, xmax] = item.box_2d;
    const w = xmax - xmin;
    const h = ymax - ymin;
    if (w > 0 && h > 0) {
      return { x: xmin, y: ymin, w, h };
    }
  }

  return null;
}

/**
 * Parse and normalize vision model bounding-box output into pixel-space DetectedRegions.
 * Automatically handles:
 * - [0, 1] fractional coordinates
 * - [0, 1000] normalized coordinates (prompt default)
 * - raw pixel coordinates (when values exceed 1000 or clearly match image dimensions)
 * - { x, y, w, h }, { x1, y1, x2, y2 }, bbox_2d [x1,y1,x2,y2], and Gemini box_2d [ymin,xmin,ymax,xmax]
 */
export function parseVisionRedactionRegions(
  rawText: string,
  width: number,
  height: number,
  categories: AutoRedactCategory[],
): DetectedRegion[] | null {
  const parsed = extractJsonArrayCandidate(rawText);
  if (!parsed) return null;

  const extracted: Array<{
    item: RawVisionRegion;
    box: { x: number; y: number; w: number; h: number };
  }> = [];

  for (const entry of parsed) {
    if (!entry || typeof entry !== "object") continue;
    const item = entry as RawVisionRegion;
    const box = extractRawBox(item);
    if (!box) continue;
    extracted.push({ item, box });
  }

  if (extracted.length === 0) {
    return [];
  }

  // Detect coordinate scale across all boxes
  let maxCoord = 0;
  for (const { box } of extracted) {
    maxCoord = Math.max(maxCoord, box.x + box.w, box.y + box.h, box.x, box.y, box.w, box.h);
  }

  // Determine divisor for x and y
  let scaleX: number;
  let scaleY: number;
  if (maxCoord <= 1.05) {
    // [0, 1] fractional coordinates
    scaleX = width;
    scaleY = height;
  } else if (maxCoord <= 1005) {
    // [0, 1000] normalized coordinates
    scaleX = width / 1000;
    scaleY = height / 1000;
  } else {
    // Raw pixel coordinates
    scaleX = 1;
    scaleY = 1;
  }

  const ts = Date.now();
  const regions: DetectedRegion[] = [];

  for (let idx = 0; idx < extracted.length; idx++) {
    const { item, box } = extracted[idx];
    const px = Math.max(0, Math.min(width - 1, Math.floor(box.x * scaleX)));
    const py = Math.max(0, Math.min(height - 1, Math.floor(box.y * scaleY)));
    const pw = Math.min(width - px, Math.ceil(box.w * scaleX));
    const ph = Math.min(height - py, Math.ceil(box.h * scaleY));

    if (pw < 2 || ph < 2) continue;

    const rawCat = item.category as AutoRedactCategory | undefined;
    const cat: AutoRedactCategory =
      rawCat && categories.includes(rawCat) ? rawCat : categories[0] || "text";

    regions.push({
      id: `auto_ai_${ts}_${idx}`,
      category: cat,
      label: item.label?.trim() || (cat === "face" ? "人脸" : "敏感区域"),
      rect: { x: px, y: py, w: Math.max(4, pw), h: Math.max(4, ph) },
      confidence: 0.9,
    });
  }

  return regions;
}
