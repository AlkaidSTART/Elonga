import { describe, expect, it, vi } from "vitest";
import { encodeCanvasToWebpDataUrl, getImageExtensionFromSrc } from "./image-encoding";

describe("image-encoding", () => {
  it("encodes canvas to compressed WebP when supported", () => {
    const toDataURL = vi.fn((type?: string, quality?: number) => {
      if (type === "image/webp") {
        return `data:image/webp;base64,MOCK_Q_${quality}`;
      }
      return "data:image/png;base64,MOCK_PNG";
    });

    const result = encodeCanvasToWebpDataUrl({ toDataURL });
    expect(result).toBe("data:image/webp;base64,MOCK_Q_0.86");
    expect(toDataURL).toHaveBeenCalledTimes(1);
    expect(toDataURL).toHaveBeenCalledWith("image/webp", 0.86);
  });

  it("clamps custom WebP quality within [0.1, 1]", () => {
    const toDataURL = vi.fn((type?: string, quality?: number) => `data:${type};base64,${quality}`);

    expect(encodeCanvasToWebpDataUrl({ toDataURL }, { quality: 1.8 })).toContain(",1");
    expect(encodeCanvasToWebpDataUrl({ toDataURL }, { quality: -0.2 })).toContain(",0.1");
    expect(encodeCanvasToWebpDataUrl({ toDataURL }, { quality: Number.NaN })).toContain(",0.86");
  });

  it("falls back to PNG when WebP encoding is unsupported or throws", () => {
    const unsupportedCanvas = {
      toDataURL: vi.fn((type?: string) =>
        type === "image/webp" ? "data:image/png;base64,FALLBACK" : "data:image/png;base64,PNG_OK",
      ),
    };
    expect(encodeCanvasToWebpDataUrl(unsupportedCanvas)).toBe("data:image/png;base64,PNG_OK");

    const throwingCanvas = {
      toDataURL: vi.fn((type?: string) => {
        if (type === "image/webp") {
          throw new Error("webp not supported");
        }
        return "data:image/png;base64,PNG_SAFE";
      }),
    };
    expect(encodeCanvasToWebpDataUrl(throwingCanvas)).toBe("data:image/png;base64,PNG_SAFE");
  });

  it("infers download file extensions from data URLs and static paths", () => {
    expect(getImageExtensionFromSrc("data:image/webp;base64,AAAA")).toBe("webp");
    expect(getImageExtensionFromSrc("data:image/jpeg;base64,AAAA")).toBe("jpg");
    expect(getImageExtensionFromSrc("data:image/jpg;base64,AAAA")).toBe("jpg");
    expect(getImageExtensionFromSrc("data:image/gif;base64,AAAA")).toBe("gif");
    expect(getImageExtensionFromSrc("data:image/png;base64,AAAA")).toBe("png");
    expect(getImageExtensionFromSrc("/images/login-hero.webp?v=1")).toBe("webp");
    expect(getImageExtensionFromSrc("/photo.jpeg")).toBe("jpg");
    expect(getImageExtensionFromSrc("/unknown")).toBe("png");
  });
});
