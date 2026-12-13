import { describe, expect, it } from "vitest";
import { parseVisionRedactionRegions } from "@/lib/auto-redact-parser";
import { computeMaskTransformFromFaceRect } from "@/lib/mask-sticker";

describe("parseVisionRedactionRegions (multi-model production compatibility)", () => {
  it("parses standard [0, 1000] {x,y,w,h} JSON wrapped in markdown fences", () => {
    const raw = `Here are the detected faces [summary]:
\`\`\`json
[
  {"category": "face", "label": "受助人面部", "x": 200, "y": 100, "w": 150, "h": 200}
]
\`\`\``;
    const regions = parseVisionRedactionRegions(raw, 1000, 800, ["face"]);
    expect(regions).not.toBeNull();
    expect(regions).toHaveLength(1);
    expect(regions![0].category).toBe("face");
    expect(regions![0].label).toBe("受助人面部");
    expect(regions![0].rect).toEqual({ x: 200, y: 80, w: 150, h: 160 });

    // End-to-end check with mask placement
    const mask = computeMaskTransformFromFaceRect(regions![0].rect, "medical-blue");
    expect(mask.cx).toBeCloseTo(275, 4);
    expect(mask.cy).toBeCloseTo(80 + 160 * 0.68, 4);
  });

  it("parses Qwen-VL / Doubao bbox_2d [x1, y1, x2, y2] format", () => {
    const raw = JSON.stringify([
      { category: "face", label: "人脸", bbox_2d: [300, 200, 500, 450] },
    ]);
    const regions = parseVisionRedactionRegions(raw, 1200, 1000, ["face"]);
    expect(regions).toHaveLength(1);
    expect(regions![0].rect).toEqual({ x: 360, y: 200, w: 240, h: 250 });
  });

  it("parses Gemini box_2d [ymin, xmin, ymax, xmax] format", () => {
    const raw = JSON.stringify([
      { category: "face", box_2d: [100, 400, 350, 600] },
    ]);
    const regions = parseVisionRedactionRegions(raw, 1000, 1000, ["face"]);
    expect(regions).toHaveLength(1);
    expect(regions![0].rect).toEqual({ x: 400, y: 100, w: 200, h: 250 });
    expect(regions![0].label).toBe("人脸");
  });

  it("auto-detects [0, 1] fractional coordinates", () => {
    const raw = JSON.stringify([
      { category: "face", x: 0.25, y: 0.2, w: 0.2, h: 0.3 },
    ]);
    const regions = parseVisionRedactionRegions(raw, 800, 600, ["face"]);
    expect(regions).toHaveLength(1);
    expect(regions![0].rect).toEqual({ x: 200, y: 120, w: 160, h: 180 });
  });

  it("auto-detects raw pixel coordinates when values exceed 1000", () => {
    const raw = JSON.stringify({
      regions: [{ category: "face", x1: 1100, y1: 400, x2: 1400, y2: 750 }],
    });
    const regions = parseVisionRedactionRegions(raw, 2000, 1500, ["face"]);
    expect(regions).toHaveLength(1);
    expect(regions![0].rect).toEqual({ x: 1100, y: 400, w: 300, h: 350 });
  });

  it("distinguishes valid empty detection [] from unparseable model output", () => {
    expect(parseVisionRedactionRegions("[]", 1000, 800, ["face"])).toEqual([]);
    expect(parseVisionRedactionRegions("Sorry, I cannot process images.", 1000, 800, ["face"])).toBeNull();
  });
});
