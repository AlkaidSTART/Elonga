const IMAGE_PLACEHOLDER_PATTERNS = [
  /!\[[^\]]*\]\([^)]*\)/gu,
  /<img\b[^>]*>/giu,
  /<figure\b[^>]*>[\s\S]*?<\/figure>/giu,
  /\[\[(?:IMAGE|图片|配图)[^\]]*\]\]/giu,
  /\[(?:图片|配图|IMAGE)\s*\d*[^\]]*\]/giu,
  /\[图\s*\d+[^\]]*\]/gu,
  /【(?:图片|配图)\s*\d*[^】]*】/gu,
  /（(?:图片|配图)\s*[：:]?[^）]*）/gu,
  /\((?:image|photo)\s*[：:]?[^)]*\)/giu,
] as const;

const DROP_META_LINE_PATTERNS = [
  /^(?:用户|任务|要求|需求|写作要求|创作要求|目标受众|面向人群|输出格式|平台|字数|关键词|配图说明|图片说明)\s*[：:]/u,
  /^(?:标题|标签|配图|图片|图注)\s*[：:]/u,
  /^(?:好的|当然|没问题)[，,。！!]?\s*(?:以下是|下面是|这是).{0,60}(?:文案|文章|稿件|成稿)/u,
  /^(?:以下是|下面是|这是).{0,30}(?:文案|文章|稿件|成稿)/u,
  /^根据(?:您|你|用户).{0,30}(?:要求|需求|信息).*(?:撰写|创作|整理|输出)/u,
  /^(?:希望|以上).{0,30}(?:满意|有帮助)/u,
] as const;

const CONTENT_LABEL_PATTERN = /^(正文|开头|钩子|结尾|互动引导)\s*[：:]\s*(.*)$/u;

function removeImagePlaceholders(text: string): string {
  return IMAGE_PLACEHOLDER_PATTERNS.reduce(
    (current, pattern) => current.replace(pattern, ""),
    text,
  );
}

/**
 * Remove prompt scaffolding and structural labels that must never appear in a
 * publication-ready manuscript. The cleanup is intentionally conservative:
 * ordinary prose that mentions users, tasks, platform names, or photos is kept.
 */
export function sanitizeManuscriptText(text: string): string {
  const source = removeImagePlaceholders(text.replace(/\r\n?/g, "\n"));
  const normalizedLines: string[] = [];

  for (const rawLine of source.split("\n")) {
    const line = rawLine.trimEnd();
    const trimmed = line.trim();

    if (!trimmed) {
      if (normalizedLines.length > 0) normalizedLines.push("");
      continue;
    }

    if (DROP_META_LINE_PATTERNS.some((pattern) => pattern.test(trimmed))) {
      continue;
    }

    const labelledContent = trimmed.match(CONTENT_LABEL_PATTERN);
    if (labelledContent) {
      const content = labelledContent[2]?.trim();
      if (content) normalizedLines.push(content);
      continue;
    }

    normalizedLines.push(line.trimStart());
  }

  return normalizedLines
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function sanitizeManuscriptTitle(title: string): string {
  const clean = removeImagePlaceholders(title.replace(/\r\n?/g, " "))
    .replace(/\s+/g, " ")
    .replace(/^#{1,6}\s*/u, "")
    .replace(/^(?:标题|题目)\s*[：:]\s*/u, "")
    .trim();

  return clean;
}
