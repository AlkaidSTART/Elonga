"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, Download, Images, Loader2 } from "lucide-react";
import { formatAiErrorMessage } from "@/lib/ai/error-messages";
import { buildLibraryImageCaption, buildLibraryImageName } from "@/lib/image-library";
import { getImageExtensionFromSrc } from "@/lib/image-encoding";
import { stylizeImage2DLocal } from "@/lib/stylize-2d-canvas";
import { useImageLibraryStore } from "@/store/useImageLibraryStore";
import { useImageStudioStore, type Style2DPreset } from "@/store/useImageStudioStore";
import { useWorkbenchStore } from "@/store/useWorkbenchStore";

const PRESETS: { id: Style2DPreset; label: string; desc: string }[] = [
  { id: "anime", label: "日系动漫", desc: "清晰墨线与高饱和色阶" },
  { id: "ghibli", label: "清新绘本", desc: "柔和日光与手绘质感" },
  { id: "cel", label: "扁平插画", desc: "利落色块与现代杂志风" },
  { id: "watercolor", label: "水彩手绘", desc: "通透晕染与细腻线稿" },
];

export function Stylize2DPanel() {
  const originalImage = useImageStudioStore((s) => s.originalImage);
  const imageMeta = useImageStudioStore((s) => s.imageMeta);
  const stylePreset = useImageStudioStore((s) => s.stylePreset);
  const stylePrompt = useImageStudioStore((s) => s.stylePrompt);
  const stylizeStrength = useImageStudioStore((s) => s.stylizeStrength);
  const isStylizing = useImageStudioStore((s) => s.isStylizing);
  const stylizedImage = useImageStudioStore((s) => s.stylizedImage);
  const stylizeMode = useImageStudioStore((s) => s.stylizeMode);
  const stylizeError = useImageStudioStore((s) => s.stylizeError);
  const setStylePreset = useImageStudioStore((s) => s.setStylePreset);
  const setStylePrompt = useImageStudioStore((s) => s.setStylePrompt);
  const setStylizeStrength = useImageStudioStore((s) => s.setStylizeStrength);
  const setIsStylizing = useImageStudioStore((s) => s.setIsStylizing);
  const setStylizeResult = useImageStudioStore((s) => s.setStylizeResult);

  const modelConfig = useWorkbenchStore((s) => s.modelConfig);
  const saveImageToLibrary = useImageLibraryStore((s) => s.saveImage);
  const [librarySaveNotice, setLibrarySaveNotice] = useState<"saved" | "exists" | null>(null);
  const saveNoticeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (saveNoticeTimerRef.current) {
        clearTimeout(saveNoticeTimerRef.current);
      }
    };
  }, []);

  const persistStylizedToLibrary = (
    dataUrl: string,
    mode: "ai" | "local" | null,
    preset: Style2DPreset,
  ) => {
    const { created } = saveImageToLibrary({
      name: buildLibraryImageName(imageMeta?.name, "stylize", preset),
      caption: buildLibraryImageCaption(imageMeta?.name, "stylize"),
      dataUrl,
      width: imageMeta?.width || 960,
      height: imageMeta?.height || 640,
      source: "stylize",
      stylePreset: preset,
      processMode: mode,
    });
    setLibrarySaveNotice(created ? "saved" : "exists");
    if (saveNoticeTimerRef.current) {
      clearTimeout(saveNoticeTimerRef.current);
    }
    saveNoticeTimerRef.current = setTimeout(() => {
      setLibrarySaveNotice(null);
    }, 2400);
  };

  const handleStylize = async () => {
    if (!originalImage) return;
    setIsStylizing(true);
    setStylizeResult(stylizedImage, stylizeMode, null);

    try {
      const res = await fetch("/api/stylize-2d", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: originalImage,
          stylePreset,
          stylePrompt,
          strength: stylizeStrength,
          modelConfig: {
            apiKey: modelConfig.imageApiKey,
            baseUrl: modelConfig.imageBaseUrl,
            port: modelConfig.imagePort,
            endpointPath: modelConfig.imageEndpointPath,
            imageModel: modelConfig.imageModel,
          },
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "风格化请求失败");
      }

      if (data.fallback) {
        const localUrl = await stylizeImage2DLocal(originalImage, stylePreset, stylizeStrength);
        setStylizeResult(localUrl, "local", null);
        persistStylizedToLibrary(localUrl, "local", stylePreset);
      } else if (data.imageUrl) {
        setStylizeResult(data.imageUrl, "ai", null);
        persistStylizedToLibrary(data.imageUrl, "ai", stylePreset);
      } else {
        throw new Error("未获取到有效的二维风格图片");
      }
    } catch (err) {
      setStylizeResult(
        null,
        null,
        formatAiErrorMessage(err, "二维风格化处理失败，请检查生图配置后重试", "image"),
      );
    } finally {
      setIsStylizing(false);
    }
  };

  const handleDownload = () => {
    if (!stylizedImage) return;
    const link = document.createElement("a");
    const baseName = imageMeta?.name?.replace(/\.[^.]+$/, "") || "image";
    const ext = getImageExtensionFromSrc(stylizedImage);
    link.download = `${baseName}_二维风格.${ext}`;
    link.href = stylizedImage;
    link.click();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12">
      {/* Left/Main Editorial Light-Table Comparison Stage */}
      <div className="flex flex-col bg-[#F2EFE8] p-5 studio-grid-light lg:col-span-8">
        <div className="mb-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-editorial text-sm font-semibold text-[#181816]">效果对比</span>
            {stylizeMode && (
              <span className="rounded border border-[#E2DDD3] bg-[#FCFBF8] px-2 py-0.5 font-mono text-[10px] font-medium text-[#57534E]">
                {stylizeMode === "ai" ? "AI 重绘" : "本地预览"}
              </span>
            )}
          </div>

          {stylizedImage && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => persistStylizedToLibrary(stylizedImage, stylizeMode, stylePreset)}
                className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-medium transition ${
                  librarySaveNotice
                    ? "border-[#1B4D3E]/35 bg-[#E9F0ED] text-[#1B4D3E]"
                    : "border-[#D5CFC3] bg-[#FCFBF8] text-[#181816] hover:border-[#181816]"
                }`}
              >
                {librarySaveNotice ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>
                      {librarySaveNotice === "saved" ? "已自动存入图片库" : "已在图片库中"}
                    </span>
                  </>
                ) : (
                  <>
                    <Images className="h-3.5 w-3.5 text-[#78716C]" />
                    <span>保存到图片库</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-1.5 rounded bg-[#1B4D3E] px-3 py-1.5 text-xs font-medium text-[#FCFBF8] transition hover:bg-[#143A2F]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>下载成品</span>
              </button>
            </div>
          )}
        </div>

        <div className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex flex-col rounded-md border border-[#E2DDD3] bg-[#FCFBF8] p-3">
            <span className="mb-2 text-xs font-medium text-[#57534E]">原图</span>
            <div className="flex flex-1 items-center justify-center overflow-hidden rounded border border-[#E2DDD3] bg-[#EAE5DC]/55 p-2.5">
              {originalImage && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={originalImage}
                  alt="原始上传图片"
                  decoding="async"
                  className="max-h-[420px] w-auto rounded-[3px] object-contain shadow-[0_4px_16px_rgba(24,24,22,0.08)]"
                />
              )}
            </div>
          </div>

          <div className="flex flex-col rounded-md border border-[#E2DDD3] bg-[#FCFBF8] p-3">
            <span className="mb-2 text-xs font-medium text-[#57534E]">风格化结果</span>
            <div className="flex min-h-[300px] flex-1 items-center justify-center overflow-hidden rounded border border-[#E2DDD3] bg-[#EAE5DC]/55 p-2.5">
              {isStylizing ? (
                <div className="flex flex-col items-center gap-2 text-[#57534E]">
                  <Loader2 className="h-5 w-5 animate-spin text-[#1B4D3E]" />
                  <span className="text-xs">渲染处理中...</span>
                </div>
              ) : stylizedImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={stylizedImage}
                  alt="二维风格化结果"
                  decoding="async"
                  className="max-h-[420px] w-auto rounded-[3px] object-contain shadow-[0_4px_16px_rgba(24,24,22,0.08)]"
                />
              ) : (
                <span className="text-xs text-[#8C857B]">选择风格后点击生成</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Right Docked Editorial Paper Inspector */}
      <aside className="flex flex-col divide-y divide-[#E2DDD3] border-t border-[#E2DDD3] bg-[#FCFBF8] lg:col-span-4 lg:border-l lg:border-t-0">
        <div className="p-5">
          <h3 className="mb-3 font-editorial text-sm font-semibold text-[#181816]">风格预设</h3>
          <div className="grid grid-cols-2 gap-2">
            {PRESETS.map((preset) => {
              const active = stylePreset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setStylePreset(preset.id)}
                  className={`rounded border px-3 py-2.5 text-left transition ${
                    active
                      ? "border-[#1B4D3E] bg-[#E9F0ED] text-[#1B4D3E]"
                      : "border-[#E2DDD3] bg-[#F6F4EF]/65 text-[#181816] hover:border-[#CFC8BA] hover:bg-[#EFECE4]/50"
                  }`}
                >
                  <div className="text-xs font-semibold">{preset.label}</div>
                  <div
                    className={`mt-0.5 text-[10px] ${
                      active ? "text-[#1B4D3E]/80" : "text-[#78716C]"
                    }`}
                  >
                    {preset.desc}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex-1 space-y-4 p-5">
          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="text-[#57534E]">风格化强度</span>
              <span className="font-mono font-medium text-[#181816] tabular-nums">
                {Math.round(stylizeStrength * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0.3}
              max={0.95}
              step={0.05}
              value={stylizeStrength}
              onChange={(e) => setStylizeStrength(Number(e.target.value))}
              className="w-full accent-[#1B4D3E]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-[#57534E]">补充画面描述（选填）</label>
            <textarea
              rows={3}
              value={stylePrompt}
              onChange={(e) => setStylePrompt(e.target.value)}
              placeholder="例如：保持主体构图、柔和自然光线..."
              className="w-full resize-none rounded border border-[#D5CFC3] bg-[#FCFBF8] p-2.5 text-xs text-[#181816] outline-none placeholder:text-[#8C857B] focus:border-[#1B4D3E]"
            />
          </div>

          {!modelConfig.imageApiKey.trim() && (
            <div className="flex items-center justify-between rounded border border-[#E2DDD3] bg-[#F6F4EF] px-3 py-2 text-[11px] text-[#57534E]">
              <span>当前为本地预览模式</span>
              <Link href="/settings" className="font-medium text-[#1B4D3E] hover:underline">
                配置密钥
              </Link>
            </div>
          )}

          {stylizeError && (
            <div className="border-l-2 border-[#B42318] bg-[#FDF2F2] px-3 py-2 text-xs text-[#B42318]">
              {stylizeError}
            </div>
          )}
        </div>

        <div className="bg-[#F6F4EF]/60 p-5">
          <button
            type="button"
            disabled={isStylizing}
            onClick={handleStylize}
            className="flex w-full items-center justify-center gap-2 rounded bg-[#1B4D3E] py-2.5 text-xs font-medium text-[#FCFBF8] transition hover:bg-[#143A2F] disabled:opacity-60"
          >
            {isStylizing ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>生成中...</span>
              </>
            ) : (
              <span>生成二维成品</span>
            )}
          </button>
        </div>
      </aside>
    </div>
  );
}
