export interface CanvasEncodeOptions {
  /** WebP lossy quality between 0 and 1. Defaults to 0.86 for crisp editorial photography & graphics. */
  quality?: number;
}

const DEFAULT_WEBP_QUALITY = 0.86;

function clampQuality(quality?: number): number {
  if (typeof quality !== "number" || !Number.isFinite(quality)) {
    return DEFAULT_WEBP_QUALITY;
  }
  return Math.min(1, Math.max(0.1, quality));
}

/**
 * Encode a canvas into a compressed WebP data URL whenever supported by the browser,
 * transparently falling back to PNG if WebP canvas encoding is unavailable.
 */
export function encodeCanvasToWebpDataUrl(
  canvas: Pick<HTMLCanvasElement, "toDataURL">,
  options: CanvasEncodeOptions = {},
): string {
  const quality = clampQuality(options.quality);
  try {
    const webp = canvas.toDataURL("image/webp", quality);
    if (webp.startsWith("data:image/webp")) {
      return webp;
    }
  } catch {
    // Fall through to PNG encoding when WebP export throws
  }
  return canvas.toDataURL("image/png");
}

/**
 * Infer a clean file extension from a data URL or image path for user downloads.
 */
export function getImageExtensionFromSrc(src: string): "webp" | "png" | "jpg" | "gif" {
  const lower = src.trim().toLowerCase();
  if (lower.startsWith("data:image/webp") || /\.webp(?:$|\?)/.test(lower)) {
    return "webp";
  }
  if (
    lower.startsWith("data:image/jpeg") ||
    lower.startsWith("data:image/jpg") ||
    /\.jpe?g(?:$|\?)/.test(lower)
  ) {
    return "jpg";
  }
  if (lower.startsWith("data:image/gif") || /\.gif(?:$|\?)/.test(lower)) {
    return "gif";
  }
  return "png";
}
