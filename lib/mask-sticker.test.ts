import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  MASK_STICKER_STYLES,
  computeMaskTransformFromFaceRect,
  createDefaultMaskTransform,
  drawMaskSelectionOverlay,
  drawMaskSticker,
  getMaskBoundingBox,
  getMaskHandlePoints,
  getMaskStylePreset,
  hitTestMaskSticker,
  resizeMaskByHandle,
  rotateMaskByPointer,
  type MaskStickerTransform,
} from "@/lib/mask-sticker";
import { useImageStudioStore } from "@/store/useImageStudioStore";

function createMockCanvasContext() {
  const gradient = { addColorStop: vi.fn() };
  return {
    save: vi.fn(),
    restore: vi.fn(),
    translate: vi.fn(),
    rotate: vi.fn(),
    beginPath: vi.fn(),
    closePath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    quadraticCurveTo: vi.fn(),
    bezierCurveTo: vi.fn(),
    arc: vi.fn(),
    fill: vi.fn(),
    stroke: vi.fn(),
    clip: vi.fn(),
    setLineDash: vi.fn(),
    createLinearGradient: vi.fn(() => gradient),
    fillStyle: "",
    strokeStyle: "",
    lineWidth: 1,
    lineCap: "butt",
    shadowColor: "",
    shadowBlur: 0,
    shadowOffsetY: 0,
  } as unknown as CanvasRenderingContext2D;
}

describe("mask-sticker geometry & rendering", () => {
  it("resolves all built-in style presets and falls back gracefully", () => {
    expect(MASK_STICKER_STYLES.length).toBe(4);
    expect(getMaskStylePreset("pine-green").label).toBe("松柏墨绿");
    expect(getMaskStylePreset("warm-linen").label).toBe("暖米棉麻");
    // @ts-expect-error testing runtime fallback for unknown style
    expect(getMaskStylePreset("unknown-style").id).toBe("medical-blue");
  });

  it("creates proportional default mask transforms clamped to sensible bounds", () => {
    const mask = createDefaultMaskTransform(480, 320, 960, 640, "pure-white");
    expect(mask.cx).toBe(480);
    expect(mask.cy).toBe(320);
    expect(mask.width).toBeGreaterThanOrEqual(88);
    expect(mask.width).toBeLessThanOrEqual(240);
    expect(mask.height).toBeGreaterThan(0);
    expect(mask.rotation).toBe(0);
    expect(mask.style).toBe("pure-white");
  });

  it("positions face mask over the lower-middle mouth/nose area", () => {
    const mask = computeMaskTransformFromFaceRect(
      { x: 100, y: 50, w: 120, h: 160 },
      "medical-blue",
    );
    expect(mask.cx).toBeCloseTo(160, 4);
    expect(mask.cy).toBeCloseTo(50 + 160 * 0.68, 4);
    expect(mask.width).toBeCloseTo(120 * 0.86, 4);
    expect(mask.height).toBeLessThanOrEqual(160 * 0.56);
    expect(mask.rotation).toBe(0);

    // Also normalizes negative drag rects and enforces minimum size
    const tiny = computeMaskTransformFromFaceRect(
      { x: 50, y: 50, w: -10, h: -10 },
      "warm-linen",
    );
    expect(tiny.cx).toBeCloseTo(45, 4);
    expect(tiny.width).toBeGreaterThanOrEqual(28);
    expect(tiny.height).toBeGreaterThanOrEqual(18);
  });

  it("computes bounding box accurately for rotated masks", () => {
    const base: MaskStickerTransform = {
      cx: 200,
      cy: 150,
      width: 100,
      height: 60,
      rotation: 0,
      style: "medical-blue",
    };
    const aabb0 = getMaskBoundingBox(base);
    expect(aabb0.x).toBeCloseTo(150, 4);
    expect(aabb0.y).toBeCloseTo(120, 4);
    expect(aabb0.w).toBeCloseTo(100, 4);
    expect(aabb0.h).toBeCloseTo(60, 4);

    // 90 deg rotation swaps width and height
    const aabb90 = getMaskBoundingBox({ ...base, rotation: Math.PI / 2 });
    expect(aabb90.w).toBeCloseTo(60, 4);
    expect(aabb90.h).toBeCloseTo(100, 4);
  });

  it("hit-tests handles and rotated body accurately", () => {
    const mask: MaskStickerTransform = {
      cx: 200,
      cy: 200,
      width: 120,
      height: 72,
      rotation: Math.PI / 4,
      style: "pine-green",
    };
    const handles = getMaskHandlePoints(mask, 1);

    expect(hitTestMaskSticker(handles.rotate, mask, 1, true)).toBe("rotate");
    expect(hitTestMaskSticker(handles.nw, mask, 1, true)).toBe("nw");
    expect(hitTestMaskSticker(handles.se, mask, 1, true)).toBe("se");
    expect(hitTestMaskSticker({ x: 200, y: 200 }, mask, 1, true)).toBe("move");
    expect(hitTestMaskSticker({ x: 20, y: 20 }, mask, 1, true)).toBeNull();

    // When includeHandles=false, rotate handle outside body should not hit
    expect(hitTestMaskSticker(handles.rotate, mask, 1, false)).toBeNull();
  });

  it("resizes from a corner handle while keeping opposite corner anchored", () => {
    const initial: MaskStickerTransform = {
      cx: 200,
      cy: 200,
      width: 100,
      height: 60,
      rotation: 0,
      style: "medical-blue",
    };
    // Initial NW is (150, 170), SE is (250, 230)
    const resized = resizeMaskByHandle(initial, "se", { x: 290, y: 250 });
    expect(resized.width).toBeCloseTo(140, 4);
    expect(resized.height).toBeCloseTo(80, 4);
    // NW corner should remain at (150, 170)
    expect(resized.cx - resized.width / 2).toBeCloseTo(150, 4);
    expect(resized.cy - resized.height / 2).toBeCloseTo(170, 4);

    // Clamps to minimum dimensions if dragged past opposite corner
    const clamped = resizeMaskByHandle(initial, "se", { x: 100, y: 100 });
    expect(clamped.width).toBeGreaterThanOrEqual(28);
    expect(clamped.height).toBeGreaterThanOrEqual(18);
  });

  it("rotates mask smoothly toward pointer angle", () => {
    const initial: MaskStickerTransform = {
      cx: 100,
      cy: 100,
      width: 100,
      height: 60,
      rotation: 0,
      style: "pure-white",
    };
    // Pointer directly to the right of center => +90 deg (PI/2)
    const rotated = rotateMaskByPointer(initial, { x: 200, y: 100 });
    expect(rotated.rotation).toBeCloseTo(Math.PI / 2, 4);
  });

  it("draws vector mask and selection overlay without throwing", () => {
    const ctx = createMockCanvasContext();
    const mask: MaskStickerTransform = {
      cx: 160,
      cy: 120,
      width: 110,
      height: 68,
      rotation: 0.2,
      style: "medical-blue",
    };

    expect(() => drawMaskSticker(ctx, mask)).not.toThrow();
    expect(ctx.translate).toHaveBeenCalledWith(160, 120);
    expect(ctx.rotate).toHaveBeenCalledWith(0.2);
    expect(ctx.fill).toHaveBeenCalled();
    expect(ctx.stroke).toHaveBeenCalled();

    expect(() => drawMaskSelectionOverlay(ctx, mask, 1)).not.toThrow();
    expect(ctx.arc).toHaveBeenCalled();
  });
});

describe("useImageStudioStore mask sticker actions", () => {
  beforeEach(() => {
    useImageStudioStore.getState().clearImage();
    useImageStudioStore.getState().setMosaicType("stackblur");
    useImageStudioStore.getState().setMaskStyle("medical-blue");
  });

  it("supports batch pushing, updating, and preserving mask actions when changing mosaic type", () => {
    const store = useImageStudioStore.getState();
    store.pushActions([
      {
        id: "auto_text_1",
        type: "stackblur",
        shape: "rect",
        intensity: 18,
        brushSize: 32,
        rect: { x: 10, y: 10, w: 80, h: 20 },
        source: "auto",
      },
      {
        id: "mask_1",
        type: "mask",
        shape: "mask",
        intensity: 18,
        brushSize: 32,
        mask: {
          cx: 120,
          cy: 140,
          width: 90,
          height: 56,
          rotation: 0,
          style: "medical-blue",
        },
        source: "manual",
        label: "人脸口罩",
      },
    ]);

    useImageStudioStore.getState().setMosaicType("pixelate");
    const afterTypeChange = useImageStudioStore.getState().actions;
    expect(afterTypeChange[0].type).toBe("pixelate");
    expect(afterTypeChange[1].type).toBe("mask");

    useImageStudioStore.getState().updateActionById("mask_1", (act) =>
      act.mask ? { ...act, mask: { ...act.mask, style: "pine-green", cx: 150 } } : act,
    );
    const updated = useImageStudioStore.getState().actions.find((a) => a.id === "mask_1");
    expect(updated?.mask?.style).toBe("pine-green");
    expect(updated?.mask?.cx).toBe(150);

    // Undo removes the last action (mask_1), redo brings it back
    useImageStudioStore.getState().undoAction();
    expect(useImageStudioStore.getState().actions).toHaveLength(1);
    useImageStudioStore.getState().redoAction();
    expect(useImageStudioStore.getState().actions).toHaveLength(2);
  });
});
