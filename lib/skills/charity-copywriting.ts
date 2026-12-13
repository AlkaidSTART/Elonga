import { callTextModel, DEFAULT_TEXT_MODEL } from "@/lib/ai/model-client";
import { generateLocalCopywriting } from "@/lib/copywriting-engine";
import { formatActivityContextForPrompt } from "@/lib/organization";
import { sanitizeManuscriptText, sanitizeManuscriptTitle } from "@/lib/manuscript";
import {
  LEGACY_CONTENT_TYPE_LABELS,
  PLATFORMS,
  WORD_COUNTS,
  type CopywritingResult,
  type ToneId,
} from "@/lib/platforms";
import type { CharityCopywritingInput, SkillDefinition } from "./types";
import { getPlatformWritingSkill } from "./platform-writing-skills";

function formatImagePromptSection(captions?: string[]): string {
  const cleanCaptions = (captions ?? []).map((caption) => caption.trim()).filter(Boolean);
  if (cleanCaptions.length === 0) return "";

  return [
    "【正文配图上下文（仅供组织段落，不得在正文中输出图片编号、占位标签或图注）】",
    ...cleanCaptions.map((caption, index) => `${index + 1}. ${caption}`),
    "请让正文自然形成与这些画面相呼应的段落，图片将由系统直接插入对应位置。",
  ].join("\n");
}

function formatTrendPromptSection(input: CharityCopywritingInput): string {
  const platformName = PLATFORMS[input.platform].name;
  const insights = input.trendInsights;
  if (!insights) {
    return `暂无前置${platformName}爆款调研数据，请结合${platformName}常规公益高传播结构进行创作。`;
  }

  const lines = [
    `【前置${platformName}爆款文案调研结论（来源：${insights.sourceLabel}）】`,
    `- 调研摘要：${insights.summary}`,
    `- 热门流量关键词：${insights.hotKeywords.join("、") || "无"}`,
    `- 近期高留存开头钩子公式：\n  ${insights.viralHooks.map((h) => `* ${h}`).join("\n  ")}`,
    `- 近期高点击标题公式：\n  ${insights.titleFormulas.map((f) => `* ${f}`).join("\n  ")}`,
  ];

  if (insights.samples.length > 0) {
    lines.push(
      `- ${platformName}爆款参考拆解：\n  ${insights.samples
        .map(
          (s, idx) =>
            `${idx + 1}. 标题示例：「${s.title}」｜参考开头：「${s.hook}」｜切入角度：${s.angle}`,
        )
        .join("\n  ")}`,
    );
  }

  return lines.join("\n");
}

export const charityCopywritingSkill: SkillDefinition<CharityCopywritingInput, CopywritingResult> =
  {
    id: "charity-copywriting",
    name: "公益机构推流文案创作",
    description:
      "结合对应平台爆款调研规律与公益机构工作流需求，生成接地气、有温度且易推流的传播文案。",
    version: "1.0.0",
    async execute(input) {
      const tone: ToneId = input.tone ?? "warm";
      const platformWritingGuidance =
        input.platformWritingGuidance?.platform === input.platform
          ? input.platformWritingGuidance
          : await getPlatformWritingSkill(input.platform).execute({
              topic: input.topic,
              contentType: input.contentType,
              wordCount: input.wordCount,
            });
      const apiKey =
        input.modelConfig?.apiKey?.trim() ||
        process.env.DEEPSEEK_API_KEY ||
        process.env.TEXT_API_KEY ||
        process.env.OPENAI_API_KEY ||
        "";

      if (!apiKey) {
        return generateLocalCopywriting({
          platform: input.platform,
          contentType: input.contentType,
          tone,
          wordCount: input.wordCount,
          topic: input.topic,
          keywords: input.keywords,
          targetAudience: input.targetAudience,
          activityContext: input.activityContext,
          trendInsights: input.trendInsights,
          imageCaptions: input.imageCaptions,
          platformWritingGuidance,
        });
      }

      const baseUrl = (
        input.modelConfig?.baseUrl?.trim() ||
        process.env.DEEPSEEK_BASE_URL ||
        process.env.TEXT_BASE_URL ||
        "https://api.deepseek.com/v1"
      ).replace(/\/+$/, "");
      const model =
        input.modelConfig?.textModel?.trim() || process.env.DEEPSEEK_MODEL || DEFAULT_TEXT_MODEL;

      const platformMeta = PLATFORMS[input.platform];
      const scenarioLabel = LEGACY_CONTENT_TYPE_LABELS[input.contentType] ?? "公益故事";
      const lengthMeta = WORD_COUNTS.find((w) => w.id === input.wordCount);

      const systemPrompt = `你是一位长期服务公益机构的新媒体内容主理人，正在交付一篇可以直接排版、直接发布的最终公益稿件，而不是提纲、创作说明或聊天回复。
请严格遵守以下规则：
1. 只写稿件本身。正文要有完整的开头、展开、细节、转折与收束，读起来是一篇独立成立的公益文章，不能写成空泛提纲、碎片化口号或半成品。
2. 正文从第一句直接进入内容，绝不复述用户需求、创作任务或提示词，不得出现“用户”“任务”“要求”“面向人群”“以下是”“根据您的要求”等说明性内容，也不得出现“标题：”“正文：”“开头：”“结尾：”等结构标签。
3. 语气要真诚、平实、有温度，尊重受助者与参与者，不居高临下说教，不卖惨，不使用商业营销黑话或过度专业术语。
4. 严格吸收本次加载的【${platformWritingGuidance.skillName}】的标题、节奏与正文结构要求，但平台技巧只能服务于文章内容，不能变成显眼的创作说明。
5. 不得编造未提供的具体人物、数字、地点、引语或成果；资料不足时用克制的概括表达，把重点放在真实议题与可执行行动上。
6. 全文绝对不能包含任何 emoji 表情符号，也不要输出 Markdown 图片语法、HTML 标签、图片编号、图注或“配图：”等占位内容。配图会由系统在成稿中直接插入。
7. 输出必须为合法 JSON 对象，字段如下：
{
  "titles": ["标题1", "标题2", "标题3"],
  "hook": "",
  "body": "完整、连贯、可直接发布的公益文章正文（开头、展开、收束均包含在 body 内）",
  "tags": ["标签1", "标签2", "标签3", "标签4", "标签5"],
  "cta": ""
}
8. hook 与 cta 保持为空字符串，不要再把文章拆成提纲式片段。只返回纯 JSON 字符串，不要输出 Markdown 代码块标记。`;

      const activityContextSection = formatActivityContextForPrompt(input.activityContext);

      const imagePromptSection = formatImagePromptSection(input.imageCaptions);
      const userPrompt = `请直接交付一篇可直接发布在【${platformMeta.name}】的完整公益稿件：
- 平台特征：${platformMeta.tagline}（${platformMeta.description}）
- 公益场景：${scenarioLabel}
- 推荐篇幅：${lengthMeta?.label}（${lengthMeta?.desc}），参考平台建议：${platformMeta.recommendedLength}
- 公益主题：${input.topic}
- 补充关键词：${input.keywords || "无特定限制"}
- 写作参考对象（只用于把握语气，不得在正文中出现）：${input.targetAudience || "关心公共议题的普通读者"}
${activityContextSection ? `\n${activityContextSection}\n` : ""}
${platformWritingGuidance.promptInstructions}
${imagePromptSection ? `\n${imagePromptSection}\n` : ""}
${formatTrendPromptSection(input)}

请严格按照上述【${platformWritingGuidance.skillName}】的写作规范，直接完成这篇公益稿件。正文必须完整、连贯、可直接发布，不需要用户再做删减、拼接或补充说明。`;

      const { text: rawContent } = await callTextModel({
        apiKey,
        baseUrl,
        port: input.modelConfig?.port,
        endpointPath: input.modelConfig?.endpointPath,
        apiFormat: input.modelConfig?.apiFormat,
        model,
        systemPrompt,
        userPrompt,
        temperature: 0.75,
        timeoutMs: 60000,
      });

      const jsonMatch = rawContent.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error("模型返回格式异常，未能解析出结构化文案");
      }

      const parsed = JSON.parse(jsonMatch[0]);
      const body = sanitizeManuscriptText(String(parsed.body ?? ""));
      if (!body) {
        throw new Error("模型返回的正文为空，未能生成完整稿件");
      }

      return {
        id: `ai_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        platform: input.platform,
        contentType: input.contentType,
        tone,
        topic: input.topic.trim(),
        titles: Array.isArray(parsed.titles)
          ? parsed.titles
              .map((title: unknown) => sanitizeManuscriptTitle(String(title)))
              .filter(Boolean)
              .slice(0, 3)
          : [],
        hook: sanitizeManuscriptText(String(parsed.hook ?? "")),
        body,
        tags: Array.isArray(parsed.tags) ? parsed.tags.slice(0, 6) : [],
        cta: sanitizeManuscriptText(String(parsed.cta ?? "")),
        tips: platformWritingGuidance.quickHighlights.length
          ? platformWritingGuidance.quickHighlights
          : platformMeta.algorithmTips,
        mode: "ai",
        createdAt: new Date().toISOString(),
        activityId: input.activityContext?.activityId,
        activityTitle: input.activityContext?.activityTitle,
        trendInsights: input.trendInsights,
      };
    },
  };
