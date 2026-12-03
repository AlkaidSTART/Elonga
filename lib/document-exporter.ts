import type { Paragraph } from "docx";
import { sanitizeManuscriptText, sanitizeManuscriptTitle } from "@/lib/manuscript";
import type { PlatformId } from "@/lib/platforms";
import type { DouyinTrendInsights } from "@/lib/skills/types";
import { sanitizeImageSrc } from "@/lib/url-safety";

export interface DocumentImageItem {
  id: string;
  name: string;
  caption: string;
  dataUrl: string;
  width: number;
  height: number;
}

export interface AssembledDocument {
  title: string;
  platform: PlatformId;
  platformName: string;
  topic: string;
  body: string;
  tags: string[];
  hook?: string;
  algorithmTips: string[];
  trendInsights?: DouyinTrendInsights;
  images: DocumentImageItem[];
  createdAt: number;
}

export type DocumentBlock =
  { type: "paragraph"; text: string } | { type: "image"; image: DocumentImageItem };

function splitManuscriptParagraphs(body: string): string[] {
  return sanitizeManuscriptText(body)
    .split(/\n{2,}|\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function isLikelyManuscriptHeading(text: string): boolean {
  const value = text.trim();
  if (!value || value.length > 42) return false;
  if (/^#{1,6}\s+/u.test(value)) return true;
  if (/^(?:0?\d{1,2}|[一二三四五六七八九十]{1,3})[、.．\s]/u.test(value)) {
    return !/[。！？；]/u.test(value);
  }
  return false;
}

function extractMatchingTokens(text: string): Set<string> {
  const normalized = text.toLowerCase().replace(/\s+/g, " ");
  const tokens = new Set<string>();

  for (const word of normalized.match(/[a-z0-9]{2,}/gu) ?? []) {
    tokens.add(word);
  }

  for (const segment of normalized.match(/[\p{Script=Han}]{2,}/gu) ?? []) {
    for (let index = 0; index < segment.length - 1; index += 1) {
      tokens.add(segment.slice(index, index + 2));
    }
  }

  return tokens;
}

function scoreImageForParagraph(image: DocumentImageItem, paragraph: string): number {
  const caption = image.caption.trim();
  if (caption && paragraph.includes(caption)) return 100;

  const imageTokens = extractMatchingTokens(`${caption} ${image.name}`);
  if (imageTokens.size === 0) return 0;

  const paragraphTokens = extractMatchingTokens(paragraph);
  let score = 0;
  for (const token of imageTokens) {
    if (paragraphTokens.has(token)) score += 1;
  }
  return score;
}

/**
 * Interleave body paragraphs and processed images as one finished manuscript.
 * Images are anchored by caption/name relevance and otherwise spread through
 * substantive paragraphs, never directly under a section heading.
 */
export function buildDocumentBlocks(doc: AssembledDocument): DocumentBlock[] {
  const paragraphs = splitManuscriptParagraphs(doc.body);
  const images = doc.images;
  if (images.length === 0) {
    return paragraphs.map((text) => ({ type: "paragraph", text }));
  }
  if (paragraphs.length === 0) {
    return images.map((image) => ({ type: "image", image }));
  }

  const substantiveIndices = paragraphs
    .map((text, index) => ({ text, index }))
    .filter(({ text }) => !isLikelyManuscriptHeading(text))
    .map(({ index }) => index);
  const anchorCandidates =
    substantiveIndices.length > 0 ? substantiveIndices : paragraphs.map((_, index) => index);

  const imagesByParagraph = new Map<number, DocumentImageItem[]>();
  let previousAnchor = -1;

  images.forEach((image, imageIndex) => {
    const spreadIndex = Math.min(
      anchorCandidates.length - 1,
      Math.round((imageIndex * anchorCandidates.length) / images.length),
    );
    const fallbackParagraphIndex = anchorCandidates[spreadIndex];
    let bestParagraphIndex = fallbackParagraphIndex;
    let bestScore = -1;
    let hasAllowedCandidate = false;

    for (const paragraphIndex of anchorCandidates) {
      if (paragraphIndex <= previousAnchor) continue;
      hasAllowedCandidate = true;
      const score = scoreImageForParagraph(image, paragraphs[paragraphIndex]);
      const distance = Math.abs(paragraphIndex - fallbackParagraphIndex);
      const bestDistance = Math.abs(bestParagraphIndex - fallbackParagraphIndex);

      if (score > bestScore || (score === bestScore && distance < bestDistance)) {
        bestParagraphIndex = paragraphIndex;
        bestScore = score;
      }
    }

    if (!hasAllowedCandidate && previousAnchor >= 0) {
      bestParagraphIndex = previousAnchor;
    }

    const grouped = imagesByParagraph.get(bestParagraphIndex) ?? [];
    grouped.push(image);
    imagesByParagraph.set(bestParagraphIndex, grouped);
    previousAnchor = bestParagraphIndex;
  });

  const blocks: DocumentBlock[] = [];
  paragraphs.forEach((text, index) => {
    blocks.push({ type: "paragraph", text });
    for (const image of imagesByParagraph.get(index) ?? []) {
      blocks.push({ type: "image", image });
    }
  });

  return blocks;
}

function sanitizeFileName(title: string): string {
  const cleaned = title
    .replace(/[\\/:*?"<>|]/g, "")
    .trim()
    .slice(0, 48);
  return cleaned || `elonga-article-${Date.now()}`;
}

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Export assembled document as Markdown (.md).
 */
export function exportDocumentAsMarkdown(doc: AssembledDocument) {
  const blocks = buildDocumentBlocks(doc);
  const lines: string[] = [];

  lines.push(`# ${sanitizeManuscriptTitle(doc.title)}`);
  lines.push("");

  for (const block of blocks) {
    if (block.type === "paragraph") {
      lines.push(block.text);
      lines.push("");
    } else {
      const alt = block.image.caption || block.image.name || "配图";
      lines.push(`![${alt}](${block.image.dataUrl})`);
      lines.push("");
    }
  }

  if (doc.tags.length > 0) {
    lines.push("---");
    lines.push("");
    lines.push(doc.tags.map((t) => `#${t.replace(/^#/, "")}`).join(" "));
    lines.push("");
  }

  const blob = new Blob([lines.join("\n")], {
    type: "text/markdown;charset=utf-8",
  });
  triggerBlobDownload(blob, `${sanitizeFileName(doc.title)}.md`);
}

async function imageUrlToPngBytes(
  dataUrl: string,
  fallbackW: number,
  fallbackH: number,
): Promise<{ bytes: Uint8Array; width: number; height: number }> {
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.crossOrigin = "anonymous";
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error("图片转换失败"));
    el.src = dataUrl;
  });

  const w = img.naturalWidth || fallbackW || 800;
  const h = img.naturalHeight || fallbackH || 600;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 上下文创建失败");
  ctx.drawImage(img, 0, 0, w, h);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("PNG 编码失败"))), "image/png");
  });

  const arrayBuffer = await blob.arrayBuffer();
  return {
    bytes: new Uint8Array(arrayBuffer),
    width: w,
    height: h,
  };
}

/**
 * Export assembled document as Word (.docx).
 */
export async function exportDocumentAsDocx(doc: AssembledDocument) {
  const { AlignmentType, Document, HeadingLevel, ImageRun, Packer, Paragraph, TextRun } =
    await import("docx");
  const blocks = buildDocumentBlocks(doc);
  const children: Paragraph[] = [];

  children.push(
    new Paragraph({
      text: doc.title,
      heading: HeadingLevel.HEADING_1,
      spacing: { after: 200 },
    }),
  );

  for (const block of blocks) {
    if (block.type === "paragraph") {
      children.push(
        new Paragraph({
          spacing: { after: 200, line: 340 },
          children: [
            new TextRun({
              text: block.text,
              size: 24,
            }),
          ],
        }),
      );
    } else {
      try {
        const { bytes, width, height } = await imageUrlToPngBytes(
          block.image.dataUrl,
          block.image.width,
          block.image.height,
        );
        const maxWidth = 520;
        const scale = Math.min(1, maxWidth / Math.max(1, width));
        const targetW = Math.round(width * scale);
        const targetH = Math.round(height * scale);

        children.push(
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 160, after: 100 },
            children: [
              new ImageRun({
                type: "png",
                data: bytes,
                transformation: {
                  width: targetW,
                  height: targetH,
                },
              }),
            ],
          }),
        );
      } catch {
        // Keep the manuscript clean if an image cannot be converted.
      }
    }
  }

  if (doc.tags.length > 0) {
    children.push(
      new Paragraph({
        spacing: { before: 240 },
        children: [
          new TextRun({
            text: doc.tags.map((t) => `#${t.replace(/^#/, "")}`).join("  "),
            color: "059669",
            size: 22,
          }),
        ],
      }),
    );
  }

  const wordDoc = new Document({
    sections: [
      {
        properties: {},
        children,
      },
    ],
  });

  const blob = await Packer.toBlob(wordDoc);
  triggerBlobDownload(blob, `${sanitizeFileName(doc.title)}.docx`);
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Export assembled document as PDF via clean native print-to-PDF iframe
 * (ensures crisp Chinese vector typography and embedded images).
 */
export function exportDocumentAsPdf(doc: AssembledDocument) {
  const blocks = buildDocumentBlocks(doc);

  const bodyHtml = blocks
    .map((block) => {
      if (block.type === "paragraph") {
        return `<p class="paragraph">${escapeHtml(block.text)}</p>`;
      }
      const safeSrc = sanitizeImageSrc(block.image.dataUrl);
      if (!safeSrc) {
        return "";
      }
      return `<figure><img src="${escapeHtml(safeSrc)}" alt="${escapeHtml(
        block.image.caption || block.image.name,
      )}" /></figure>`;
    })
    .filter(Boolean)
    .join("\n");

  const tagsHtml =
    doc.tags.length > 0
      ? `<div class="tags">${doc.tags
          .map((t) => `<span>#${escapeHtml(t.replace(/^#/, ""))}</span>`)
          .join("")}</div>`
      : "";

  const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(doc.title)}</title>
  <style>
    @page { size: A4; margin: 18mm 16mm; }
    * { box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
      color: #171717;
      line-height: 1.75;
      margin: 0;
      padding: 0;
      font-size: 14px;
    }
    h1 {
      font-size: 22px;
      line-height: 1.35;
      margin: 0 0 8px 0;
      color: #0a0a0a;
    }
    .paragraph {
      margin: 0 0 14px 0;
      white-space: pre-wrap;
      text-align: justify;
    }
    figure {
      margin: 18px 0;
      text-align: center;
      page-break-inside: avoid;
    }
    figure img {
      max-width: 100%;
      max-height: 420px;
      border-radius: 8px;
      object-fit: contain;
    }
    .tags {
      margin-top: 24px;
      padding-top: 14px;
      border-top: 1px solid #e5e5e5;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .tags span {
      font-size: 12px;
      color: #047857;
      background: #ecfdf5;
      padding: 3px 10px;
      border-radius: 999px;
    }
  </style>
</head>
<body>
  <article>
    <h1>${escapeHtml(sanitizeManuscriptTitle(doc.title))}</h1>
    ${bodyHtml}
  </article>
  ${tagsHtml}
</body>
</html>`;

  const iframe = document.createElement("iframe");
  // Disallow scripts inside the print iframe while keeping same-origin document write & print
  iframe.setAttribute("sandbox", "allow-same-origin allow-modals");
  iframe.style.position = "fixed";
  iframe.style.right = "0";
  iframe.style.bottom = "0";
  iframe.style.width = "0";
  iframe.style.height = "0";
  iframe.style.border = "0";
  document.body.appendChild(iframe);

  const iframeDoc = iframe.contentWindow?.document;
  if (!iframeDoc || !iframe.contentWindow) {
    document.body.removeChild(iframe);
    return;
  }

  iframeDoc.open();
  iframeDoc.write(html);
  iframeDoc.close();

  const triggerPrint = () => {
    iframe.contentWindow?.focus();
    iframe.contentWindow?.print();
    setTimeout(() => {
      if (document.body.contains(iframe)) {
        document.body.removeChild(iframe);
      }
    }, 1500);
  };

  const imgs = Array.from(iframeDoc.images);
  if (imgs.length === 0) {
    setTimeout(triggerPrint, 120);
  } else {
    Promise.all(
      imgs.map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise<void>((res) => {
              img.onload = () => res();
              img.onerror = () => res();
            }),
      ),
    ).then(() => setTimeout(triggerPrint, 120));
  }
}
