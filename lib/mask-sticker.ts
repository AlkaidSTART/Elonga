export type MaskStickerStyle = "medical-blue" | "pure-white" | "warm-linen" | "pine-green";

export interface MaskStickerTransform {
  cx: number;
  cy: number;
  width: number;
  height: number;
  rotation: number;
  style: MaskStickerStyle;
}

export interface MaskStickerStylePreset {
  id: MaskStickerStyle;
  label: string;
  desc: string;
  bodyTop: string;
  bodyBottom: string;
  border: string;
  pleatShadow: string;
  pleatHighlight: string;
  noseWire: string;
  earLoop: string;
  stitch: string;
}

export const MASK_STICKER_STYLES: MaskStickerStylePreset[] = [
  {
    id: "medical-blue",
    label: "医用浅蓝",
    desc: "经典三层褶皱无纺布",
    bodyTop: "#DCEFF9",
    bodyBottom: "#B8DEF2",
    border: "#8BBBD6",
    pleatShadow: "rgba(56, 114, 148, 0.28)",
    pleatHighlight: "rgba(255, 255, 255, 0.65)",
    noseWire: "rgba(74, 127, 158, 0.45)",
    earLoop: "#EEF5F8",
    stitch: "rgba(74, 127, 158, 0.35)",
  },
  {
    id: "pure-white",
    label: "素白医用",
    desc: "洁净百搭轻薄款",
    bodyTop: "#FFFFFF",
    bodyBottom: "#F1EFE9",
    border: "#CFCAC0",
    pleatShadow: "rgba(120, 113, 108, 0.22)",
    pleatHighlight: "rgba(255, 255, 255, 0.9)",
    noseWire: "rgba(140, 133, 123, 0.38)",
    earLoop: "#F7F5F0",
    stitch: "rgba(140, 133, 123, 0.32)",
  },
  {
    id: "warm-linen",
    label: "暖米棉麻",
    desc: "温和暖纸布艺质感",
    bodyTop: "#F3EAE0",
    bodyBottom: "#E2D3C1",
    border: "#BDA993",
    pleatShadow: "rgba(122, 95, 70, 0.25)",
    pleatHighlight: "rgba(255, 251, 245, 0.58)",
    noseWire: "rgba(138, 106, 78, 0.42)",
    earLoop: "#EFE6DC",
    stitch: "rgba(138, 106, 78, 0.34)",
  },
  {
    id: "pine-green",
    label: "松柏墨绿",
    desc: "沉静公益主题配色",
    bodyTop: "#276250",
    bodyBottom: "#1B4D3E",
    border: "#143A2F",
    pleatShadow: "rgba(12, 34, 27, 0.42)",
    pleatHighlight: "rgba(233, 240, 237, 0.22)",
    noseWire: "rgba(233, 240, 237, 0.35)",
    earLoop: "#E9F0ED",
    stitch: "rgba(233, 240, 237, 0.28)",
  },
];

export type MaskHandleKind = "move" | "rotate" | "nw" | "ne" | "se" | "sw";

export interface MaskPoint {
  x: number;
  y: number;
}

const MIN_MASK_WIDTH = 28;
const MIN_MASK_HEIGHT = 18;
const DEFAULT_ASPECT = 0.62;

export function getMaskStylePreset(style: MaskStickerStyle): MaskStickerStylePreset {
  return MASK_STICKER_STYLES.find((s) => s.id === style) ?? MASK_STICKER_STYLES[0];
}

export function createDefaultMaskTransform(
  cx: number,
  cy: number,
  canvasW: number,
  canvasH: number,
  style: MaskStickerStyle,
): MaskStickerTransform {
  const baseWidth = Math.max(88, Math.min(240, Math.round(Math.min(canvasW, canvasH) * 0.24)));
  const baseHeight = Math.max(MIN_MASK_HEIGHT, Math.round(baseWidth * DEFAULT_ASPECT));
  return {
    cx,
    cy,
    width: baseWidth,
    height: baseHeight,
    rotation: 0,
    style,
  };
}

export function computeMaskTransformFromFaceRect(
  faceRect: { x: number; y: number; w: number; h: number },
  style: MaskStickerStyle,
): MaskStickerTransform {
  const normW = Math.abs(faceRect.w);
  const normH = Math.abs(faceRect.h);
  const minX = faceRect.w >= 0 ? faceRect.x : faceRect.x + faceRect.w;
  const minY = faceRect.h >= 0 ? faceRect.y : faceRect.y + faceRect.h;

  const width = Math.max(MIN_MASK_WIDTH, normW * 0.86);
  const idealHeight = width * DEFAULT_ASPECT;
  const maxHeight = Math.max(MIN_MASK_HEIGHT, normH * 0.56);
  const height = Math.max(MIN_MASK_HEIGHT, Math.min(idealHeight, maxHeight));

  return {
    cx: minX + normW / 2,
    cy: minY + normH * 0.68,
    width,
    height,
    rotation: 0,
    style,
  };
}

export function getMaskCorners(mask: MaskStickerTransform): {
  nw: MaskPoint;
  ne: MaskPoint;
  se: MaskPoint;
  sw: MaskPoint;
} {
  const hw = mask.width / 2;
  const hh = mask.height / 2;
  const cos = Math.cos(mask.rotation);
  const sin = Math.sin(mask.rotation);

  const toWorld = (lx: number, ly: number): MaskPoint => ({
    x: mask.cx + lx * cos - ly * sin,
    y: mask.cy + lx * sin + ly * cos,
  });

  return {
    nw: toWorld(-hw, -hh),
    ne: toWorld(hw, -hh),
    se: toWorld(hw, hh),
    sw: toWorld(-hw, hh),
  };
}

export function getMaskHandlePoints(
  mask: MaskStickerTransform,
  scaleUnit = 1,
): {
  nw: MaskPoint;
  ne: MaskPoint;
  se: MaskPoint;
  sw: MaskPoint;
  rotate: MaskPoint;
  topCenter: MaskPoint;
} {
  const corners = getMaskCorners(mask);
  const cos = Math.cos(mask.rotation);
  const sin = Math.sin(mask.rotation);
  const hh = mask.height / 2;
  const rotateOffset = hh + 24 * scaleUnit;

  return {
    ...corners,
    topCenter: {
      x: mask.cx + hh * sin,
      y: mask.cy - hh * cos,
    },
    rotate: {
      x: mask.cx + rotateOffset * sin,
      y: mask.cy - rotateOffset * cos,
    },
  };
}

export function getMaskBoundingBox(mask: MaskStickerTransform): {
  x: number;
  y: number;
  w: number;
  h: number;
} {
  const { nw, ne, se, sw } = getMaskCorners(mask);
  const xs = [nw.x, ne.x, se.x, sw.x];
  const ys = [nw.y, ne.y, se.y, sw.y];
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  return {
    x: minX,
    y: minY,
    w: Math.max(1, maxX - minX),
    h: Math.max(1, maxY - minY),
  };
}

export function hitTestMaskSticker(
  point: MaskPoint,
  mask: MaskStickerTransform,
  scaleUnit = 1,
  includeHandles = true,
): MaskHandleKind | null {
  const handleRadius = Math.max(10, 12 * scaleUnit);

  if (includeHandles) {
    const handles = getMaskHandlePoints(mask, scaleUnit);
    const checkList: Array<{ kind: MaskHandleKind; pt: MaskPoint }> = [
      { kind: "rotate", pt: handles.rotate },
      { kind: "nw", pt: handles.nw },
      { kind: "ne", pt: handles.ne },
      { kind: "se", pt: handles.se },
      { kind: "sw", pt: handles.sw },
    ];
    for (const item of checkList) {
      const dx = point.x - item.pt.x;
      const dy = point.y - item.pt.y;
      if (dx * dx + dy * dy <= handleRadius * handleRadius) {
        return item.kind;
      }
    }
  }

  // Transform pointer into local unrotated coordinate space
  const dx = point.x - mask.cx;
  const dy = point.y - mask.cy;
  const cos = Math.cos(-mask.rotation);
  const sin = Math.sin(-mask.rotation);
  const localX = dx * cos - dy * sin;
  const localY = dx * sin + dy * cos;

  const pad = 4 * scaleUnit;
  if (
    Math.abs(localX) <= mask.width / 2 + pad &&
    Math.abs(localY) <= mask.height / 2 + pad
  ) {
    return "move";
  }

  return null;
}

export function resizeMaskByHandle(
  initialMask: MaskStickerTransform,
  handle: "nw" | "ne" | "se" | "sw",
  pointer: MaskPoint,
): MaskStickerTransform {
  const cos = Math.cos(-initialMask.rotation);
  const sin = Math.sin(-initialMask.rotation);

  // Opposite corner acts as fixed anchor in local space
  const hw = initialMask.width / 2;
  const hh = initialMask.height / 2;
  const anchorLocal: MaskPoint = {
    x: handle === "nw" || handle === "sw" ? hw : -hw,
    y: handle === "nw" || handle === "ne" ? hh : -hh,
  };

  // Pointer in initial local space
  const dx = pointer.x - initialMask.cx;
  const dy = pointer.y - initialMask.cy;
  const ptrLocal: MaskPoint = {
    x: dx * cos - dy * sin,
    y: dx * sin + dy * cos,
  };

  const signX = handle === "ne" || handle === "se" ? 1 : -1;
  const signY = handle === "se" || handle === "sw" ? 1 : -1;

  const rawW = (ptrLocal.x - anchorLocal.x) * signX;
  const rawH = (ptrLocal.y - anchorLocal.y) * signY;

  const nextWidth = Math.max(MIN_MASK_WIDTH, rawW);
  const nextHeight = Math.max(MIN_MASK_HEIGHT, rawH);

  // Compute new center in local space relative to fixed anchor
  const newCenterLocal: MaskPoint = {
    x: anchorLocal.x + (signX * nextWidth) / 2,
    y: anchorLocal.y + (signY * nextHeight) / 2,
  };

  // Convert local center back to world space
  const wCos = Math.cos(initialMask.rotation);
  const wSin = Math.sin(initialMask.rotation);
  return {
    ...initialMask,
    cx: initialMask.cx + newCenterLocal.x * wCos - newCenterLocal.y * wSin,
    cy: initialMask.cy + newCenterLocal.x * wSin + newCenterLocal.y * wCos,
    width: nextWidth,
    height: nextHeight,
  };
}

export function rotateMaskByPointer(
  mask: MaskStickerTransform,
  pointer: MaskPoint,
): MaskStickerTransform {
  const angle = Math.atan2(pointer.y - mask.cy, pointer.x - mask.cx) + Math.PI / 2;
  return {
    ...mask,
    rotation: angle,
  };
}

/**
 * Draw a crisp, scalable vector surgical/fabric face mask onto a 2D canvas.
 */
export function drawMaskSticker(
  ctx: CanvasRenderingContext2D,
  mask: MaskStickerTransform,
) {
  const preset = getMaskStylePreset(mask.style);
  const w = Math.max(MIN_MASK_WIDTH, mask.width);
  const h = Math.max(MIN_MASK_HEIGHT, mask.height);
  const hw = w / 2;
  const hh = h / 2;

  ctx.save();
  ctx.translate(mask.cx, mask.cy);
  ctx.rotate(mask.rotation);

  // 1. Ear loops (subtle curved straps extending slightly on both sides)
  const loopExtend = Math.max(6, w * 0.14);
  const strapLineWidth = Math.max(1.5, Math.min(4.5, w * 0.022));
  ctx.save();
  ctx.strokeStyle = preset.earLoop;
  ctx.lineWidth = strapLineWidth;
  ctx.lineCap = "round";
  ctx.shadowColor = "rgba(24, 24, 22, 0.16)";
  ctx.shadowBlur = Math.max(1, w * 0.015);

  // Left ear loop
  ctx.beginPath();
  ctx.moveTo(-hw + w * 0.04, -hh * 0.62);
  ctx.bezierCurveTo(
    -hw - loopExtend,
    -hh * 0.56,
    -hw - loopExtend,
    hh * 0.56,
    -hw + w * 0.06,
    hh * 0.6,
  );
  ctx.stroke();

  // Right ear loop
  ctx.beginPath();
  ctx.moveTo(hw - w * 0.04, -hh * 0.62);
  ctx.bezierCurveTo(
    hw + loopExtend,
    -hh * 0.56,
    hw + loopExtend,
    hh * 0.56,
    hw - w * 0.06,
    hh * 0.6,
  );
  ctx.stroke();
  ctx.restore();

  // 2. Mask body path (gently arched nose bridge, tapered chin edge)
  const drawBodyPath = () => {
    const topArch = hh * 0.14;
    const bottomDip = hh * 0.16;
    const chinInset = hw * 0.1;
    const r = Math.min(hw, hh) * 0.24;

    ctx.beginPath();
    // Start top-left corner
    ctx.moveTo(-hw + r, -hh + topArch);
    // Top edge arched up for nose bridge
    ctx.quadraticCurveTo(0, -hh - topArch * 1.1, hw - r, -hh + topArch);
    // Top-right corner
    ctx.quadraticCurveTo(hw, -hh + topArch, hw, -hh + topArch + r);
    // Right cheek edge curving gently inward toward chin
    ctx.quadraticCurveTo(hw, hh * 0.35, hw - chinInset, hh - bottomDip);
    // Bottom chin contour
    ctx.quadraticCurveTo(0, hh + bottomDip * 0.75, -hw + chinInset, hh - bottomDip);
    // Left cheek edge
    ctx.quadraticCurveTo(-hw, hh * 0.35, -hw, -hh + topArch + r);
    // Top-left corner close
    ctx.quadraticCurveTo(-hw, -hh + topArch, -hw + r, -hh + topArch);
    ctx.closePath();
  };

  // Fill with soft vertical gradient + subtle drop shadow for photographic realism
  ctx.save();
  ctx.shadowColor = "rgba(24, 24, 22, 0.18)";
  ctx.shadowBlur = Math.max(3, w * 0.04);
  ctx.shadowOffsetY = Math.max(1, h * 0.03);

  const grad = ctx.createLinearGradient(0, -hh, 0, hh);
  grad.addColorStop(0, preset.bodyTop);
  grad.addColorStop(1, preset.bodyBottom);
  drawBodyPath();
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();

  // Clip interior details to mask body
  ctx.save();
  drawBodyPath();
  ctx.clip();

  // 3. Nose bridge wire seam
  const wireW = hw * 0.56;
  const wireY = -hh * 0.72;
  ctx.strokeStyle = preset.noseWire;
  ctx.lineWidth = Math.max(1.2, h * 0.025);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-wireW, wireY + hh * 0.05);
  ctx.quadraticCurveTo(0, wireY - hh * 0.08, wireW, wireY + hh * 0.05);
  ctx.stroke();

  // 4. Three horizontal pleats (shadow + highlight pair)
  const pleatYs = [-hh * 0.24, hh * 0.08, hh * 0.38];
  const pleatSpan = hw * 0.86;
  const pleatLineW = Math.max(1, h * 0.022);

  for (const py of pleatYs) {
    // Shadow line
    ctx.strokeStyle = preset.pleatShadow;
    ctx.lineWidth = pleatLineW;
    ctx.beginPath();
    ctx.moveTo(-pleatSpan, py);
    ctx.quadraticCurveTo(0, py + hh * 0.11, pleatSpan, py);
    ctx.stroke();

    // Soft highlight just beneath
    ctx.strokeStyle = preset.pleatHighlight;
    ctx.lineWidth = Math.max(0.8, pleatLineW * 0.75);
    ctx.beginPath();
    ctx.moveTo(-pleatSpan * 0.96, py + pleatLineW * 1.15);
    ctx.quadraticCurveTo(0, py + hh * 0.11 + pleatLineW * 1.15, pleatSpan * 0.96, py + pleatLineW * 1.15);
    ctx.stroke();
  }

  // 5. Side binding vertical weld accents
  const sideInset = hw * 0.82;
  ctx.strokeStyle = preset.stitch;
  ctx.lineWidth = Math.max(1, w * 0.012);
  ctx.setLineDash([Math.max(2, h * 0.05), Math.max(2, h * 0.04)]);
  ctx.beginPath();
  ctx.moveTo(-sideInset, -hh * 0.65);
  ctx.lineTo(-sideInset + hw * 0.05, hh * 0.62);
  ctx.moveTo(sideInset, -hh * 0.65);
  ctx.lineTo(sideInset - hw * 0.05, hh * 0.62);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.restore();

  // 6. Crisp outer border
  drawBodyPath();
  ctx.strokeStyle = preset.border;
  ctx.lineWidth = Math.max(1.2, Math.min(2.6, w * 0.014));
  ctx.stroke();

  ctx.restore();
}

/**
 * Draw interactive selection frame + resize/rotate handles on the overlay canvas.
 */
export function drawMaskSelectionOverlay(
  ctx: CanvasRenderingContext2D,
  mask: MaskStickerTransform,
  scaleUnit = 1,
) {
  const handles = getMaskHandlePoints(mask, scaleUnit);
  const corners = [handles.nw, handles.ne, handles.se, handles.sw];

  ctx.save();

  // Selection box
  ctx.strokeStyle = "#1B4D3E";
  ctx.lineWidth = 1.75 * scaleUnit;
  ctx.beginPath();
  ctx.moveTo(handles.nw.x, handles.nw.y);
  ctx.lineTo(handles.ne.x, handles.ne.y);
  ctx.lineTo(handles.se.x, handles.se.y);
  ctx.lineTo(handles.sw.x, handles.sw.y);
  ctx.closePath();
  ctx.stroke();

  // Rotation stem
  ctx.beginPath();
  ctx.moveTo(handles.topCenter.x, handles.topCenter.y);
  ctx.lineTo(handles.rotate.x, handles.rotate.y);
  ctx.stroke();

  // Corner resize handles
  const cornerR = 5 * scaleUnit;
  for (const pt of corners) {
    ctx.fillStyle = "#FCFBF8";
    ctx.strokeStyle = "#1B4D3E";
    ctx.lineWidth = 1.75 * scaleUnit;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, cornerR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Rotation handle (accent terracotta dot inside warm paper ring)
  const rotR = 6 * scaleUnit;
  ctx.fillStyle = "#FCFBF8";
  ctx.strokeStyle = "#B85D3B";
  ctx.lineWidth = 2 * scaleUnit;
  ctx.beginPath();
  ctx.arc(handles.rotate.x, handles.rotate.y, rotR, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#B85D3B";
  ctx.beginPath();
  ctx.arc(handles.rotate.x, handles.rotate.y, 2 * scaleUnit, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}
