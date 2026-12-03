import {
  LEGACY_CONTENT_TYPE_LABELS,
  PLATFORMS,
  type ContentTypeId,
  type CopywritingResult,
  type PlatformId,
  type ToneId,
  type WordCountId,
} from "./platforms";
import type { DouyinTrendInsights, PlatformWritingGuidance } from "./skills/types";
import { getPlatformWritingSkill } from "./skills/platform-writing-skills";
import type { ActivityContextPayload } from "./organization";

export interface CopywritingRequest {
  platform: PlatformId;
  contentType: ContentTypeId;
  tone?: ToneId;
  wordCount: WordCountId;
  topic: string;
  keywords?: string;
  targetAudience?: string;
  activityContext?: ActivityContextPayload;
  trendInsights?: DouyinTrendInsights;
  imageCaptions?: string[];
  platformWritingGuidance?: PlatformWritingGuidance;
}

function parseKeywords(raw?: string): string[] {
  if (!raw) return [];
  return raw
    .split(/[,，、\s]+/)
    .map((k) => k.trim())
    .filter(Boolean)
    .slice(0, 6);
}

export function generateLocalCopywriting(req: CopywritingRequest): CopywritingResult {
  const platformMeta = PLATFORMS[req.platform];
  const scenarioLabel = LEGACY_CONTENT_TYPE_LABELS[req.contentType] ?? "公益故事";
  const tone: ToneId = req.tone ?? "warm";
  const topic = req.topic.trim() || "社区公益微光行动";
  const kwList = parseKeywords(req.keywords);
  const titles = buildCharityTitles(req.platform, topic, req.contentType, req.trendInsights);
  const body = buildCharityBody(req, topic, kwList);

  const platformSkill = getPlatformWritingSkill(req.platform);
  const tips = req.platformWritingGuidance?.quickHighlights?.length
    ? req.platformWritingGuidance.quickHighlights
    : platformSkill.quickHighlights.length
      ? platformSkill.quickHighlights
      : platformMeta.algorithmTips;

  return {
    id: `draft_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    platform: req.platform,
    contentType: req.contentType,
    tone,
    topic,
    titles,
    hook: "",
    body,
    tags: buildCharityTags(req.platform, topic, kwList, scenarioLabel, req.trendInsights),
    cta: "",
    tips,
    mode: "local",
    createdAt: new Date().toISOString(),
    activityId: req.activityContext?.activityId,
    activityTitle: req.activityContext?.activityTitle,
    trendInsights: req.trendInsights,
  };
}

function ensureSentenceEnd(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return "";
  return /[。！？!?]$/u.test(trimmed) ? trimmed : `${trimmed}。`;
}

function buildActivityOpening(ctx: CopywritingRequest["activityContext"], topic: string): string {
  if (!ctx?.activityTitle) {
    return [
      `关于「${topic}」，我们想先从一件容易被忽略的小事说起。`,
      "它可能没有宏大的场面，却和每一个生活在其中的人有关。",
      "当我们真正走近去看，会发现公益并不只是遥远的口号，而是一次次具体、耐心、能够被看见的行动。",
    ].join("\n\n");
  }

  const orgName = ctx.orgName?.trim() || "我们";
  const location = ctx.activityLocation?.trim() || "项目现场";
  const datePrefix = ctx.activityDate?.trim() ? `${ctx.activityDate.trim()}，` : "";
  const paragraphs = [`${datePrefix}${orgName}在${location}开展了「${ctx.activityTitle}」。`];

  if (ctx.highlights?.trim()) {
    paragraphs.push(ensureSentenceEnd(ctx.highlights));
  } else {
    paragraphs.push(
      "从筹备到落地，参与者把注意力放在最具体的需要上：确认每一个细节，也认真回应每一份托付。",
    );
  }

  const facts: string[] = [];
  if (ctx.participantCount?.trim()) {
    facts.push(`参与人数为${ctx.participantCount.trim()}`);
  }
  if (ctx.fundOrGoods?.trim()) {
    facts.push(`落实的善款或物资为${ctx.fundOrGoods.trim()}`);
  }
  if (facts.length > 0) {
    paragraphs.push(`这次行动中，${facts.join("，")}。`);
  }

  return paragraphs.join("\n\n");
}

function buildCharityTitles(
  platform: PlatformId,
  topic: string,
  contentType: ContentTypeId,
  trendInsights?: DouyinTrendInsights,
): string[] {
  const sampleTitle = trendInsights?.samples?.[0]?.title?.trim();

  if (platform === "douyin") {
    return [
      sampleTitle || `关于「${topic}」，现场传回来的这一幕让人心里一暖`,
      `别小看这一次顺手转发，它真的在帮「${topic}」带来改变`,
      `很多人问我们为什么坚持做「${topic}」，答案就在现场`,
    ];
  }
  if (platform === "toutiao") {
    return [
      `走近「${topic}」一线：那些容易被忽略的真实需求与温暖变化`,
      `为什么越来越多人开始关注${topic}？一线志愿者记录下这些细节`,
      `透明回访「${topic}」：每一份微小善意，最终都落到了实处`,
    ];
  }
  if (platform === "xiaohongshu") {
    return [
      `被问了好多次的「${topic}」，整理了一份真实一线记录`,
      `普通人也能轻松参与的「${topic}」｜看完这篇就懂了`,
      `关于「${topic}」的温暖瞬间：微小的善意真的会被看见`,
    ];
  }

  const angle =
    contentType === "activity" ? "行动倡议" : contentType === "science" ? "公益科普" : "温暖记录";

  return [
    `「${topic}」${angle}：微光聚在一起，真的可以照亮很远的地方`,
    `写给所有关心${topic}的人：我们不需要完美英雄，只需要多一点行动`,
    `在「${topic}」的现场，我们看到了普通人善意最动人的样子`,
  ];
}

function buildCharityBody(req: CopywritingRequest, topic: string, kwList: string[]): string {
  const opening = buildActivityOpening(req.activityContext, topic);
  const focus = kwList.length > 0 ? `这次我们关注的重点，是${kwList.slice(0, 2).join("与")}。` : "";
  const missionText = req.activityContext?.orgMission?.trim();
  const mission = missionText
    ? /^(聚焦|关注|致力于|以)/u.test(missionText)
      ? `我们始终${ensureSentenceEnd(missionText)}`
      : `我们的使命，是${ensureSentenceEnd(missionText)}`
    : "我们始终相信，真正有力量的公益，不是替别人做决定，而是让更多具体的人被看见、被理解，并拥有参与改变的机会。";
  const cta = buildCharityCta(req.platform, topic);
  const signOff = req.activityContext?.orgSignOff?.trim();

  if (req.platform === "douyin") {
    const sections = [
      opening,
      focus,
      "第一，先把真实需求看清楚。",
      `「${topic}」不是一个抽象的话题。它落在每一次走访、每一次沟通、每一个具体而微小的需要里。只有先走近，才知道什么该做、什么不该做，也才能让善意真正抵达。`,
      "第二，把参与门槛降下来。",
      "公益不是少数人的全力以赴，也可以是普通人的顺手而为。一次认真阅读、一次准确转发、一次力所能及的参与，都可能让需要被看见的事情多一个被看见的机会。",
      "第三，让每一份善意都有回音。",
      "行动之后，最重要的是持续反馈：做了什么、改变了什么、还有哪些问题需要继续解决。透明不是一句口号，而是把过程讲清楚，把结果交代明白。",
    ];
    if (req.wordCount === "long") {
      sections.push(
        "第四，把一次行动变成可持续的日常。",
        `公益的价值，不只在于某个瞬间的热烈，更在于行动结束之后，关注仍然留在原地。对「${topic}」而言，真正长久的改变，往往来自一次次看似普通却不中断的坚持。`,
      );
    }
    sections.push(mission, cta);
    if (signOff) sections.push(signOff);
    return sections.filter(Boolean).join("\n\n");
  }

  if (req.platform === "toutiao") {
    const sections = [
      opening,
      focus,
      "一、为什么这件小事值得被认真对待",
      `「${topic}」背后连接着具体的人与具体的生活。很多公共议题之所以容易被忽略，并不是因为它不重要，而是因为它离我们的日常太近，近到我们常常以为它自然会变好。${mission}`,
      "二、把公益落到可以执行的细节里",
      "一次可靠行动，离不开三件事：先核实真实需求，再把资源用在最需要的地方，最后把过程和结果如实告诉大家。这样的顺序看似朴素，却能避免善意被浪费，也能让参与者知道自己的一份支持去了哪里。",
      "三、普通人可以从哪里开始",
      "参与并不总是意味着做出很大的承诺。了解议题、转发可靠信息、尊重受助者的隐私与选择、在力所能及时加入一次志愿服务，都是真实有效的参与。公益需要热情，也需要耐心与边界感。",
    ];
    if (req.wordCount === "long") {
      sections.push(
        "四、改变发生在一次次不中断的行动里",
        `比一次热闹更重要的，是行动能否继续。围绕「${topic}」，我们需要的不只是一次关注，而是持续了解、持续反馈、持续改进。每一份普通的坚持，都会让下一次行动更有把握。`,
      );
    }
    sections.push(cta);
    if (signOff) sections.push(signOff);
    return sections.filter(Boolean).join("\n\n");
  }

  if (req.platform === "xiaohongshu") {
    const sections = [
      opening,
      focus,
      "1. 真实的需求，往往藏在很小的细节里",
      `谈到「${topic}」，我们最想记录的不是漂亮的数字，而是那些具体的瞬间：有人停下来问一句“还需要什么”，有人把一件小事认真做完，也有人在自己能力范围内，悄悄把善意递了出去。`,
      "2. 参与公益，不一定要从宏大的事情开始",
      "了解议题、转发一条可靠的信息、尊重当事人的隐私、在力所能及时加入一次行动，都是普通人可以做到的事。公益不是被放在远处仰望的词，它更像一种日常选择。",
      "3. 让每一次行动都有清楚的回应",
      "我们愿意把做过的事讲清楚，也愿意把还没有做好的地方说明白。因为信任不是靠口号建立的，而是靠一次次真实、可核对的行动慢慢积累。",
    ];
    if (req.wordCount === "long") {
      sections.push(
        "4. 把关注留得久一点",
        `对「${topic}」来说，最珍贵的不是一时热度，而是热度过去之后仍有人愿意继续关心。微小的行动重复发生，才会慢慢变成生活里真正的改变。`,
      );
    }
    sections.push(mission, cta);
    if (signOff) sections.push(signOff);
    return sections.filter(Boolean).join("\n\n");
  }

  const sections = [
    opening,
    focus,
    `01  为什么我们想认真讲讲「${topic}」`,
    "很多时候，公益传播最难的并不是讲一个动人的故事，而是让人理解这件事与自己的生活究竟有什么关系。真正值得被看见的，是需求背后的处境，是行动带来的微小变化，也是每一个普通人可以参与的位置。",
    mission,
    "02  把一件正确的事，耐心做完",
    "善意需要热情，也需要方法。先了解真实需求，再确认资源与行动边界，之后持续反馈结果，这样的公益才不会停留在短暂的感动里。它可能不轰烈，却能让每一次托付都有去处，让每一份信任都有回应。",
    "03  我们可以一起做什么",
    "了解议题、分享可靠信息、尊重受助者的隐私与选择、在力所能及时参与一次志愿服务，都是可执行的支持。公益不是替别人生活，而是与更多人一起，把改善发生的机会一点点扩大。",
  ];
  if (req.wordCount === "long") {
    sections.push(
      "04  让改变留在行动之后",
      `一次行动会结束，但关注不应该结束。围绕「${topic}」，我们还会继续记录真实进展，也会继续听见新的需要。改变往往不是某一个瞬间完成的，而是由许多不声张的坚持共同写下的。`,
    );
  }
  sections.push(cta);
  if (signOff) sections.push(signOff);
  return sections.filter(Boolean).join("\n\n");
}

function buildCharityCta(platform: PlatformId, topic: string): string {
  if (platform === "douyin") {
    return `如果你也支持「${topic}」，请在评论区打出一句鼓励，或者转给身边同样热心的朋友，让这条视频被更多人刷到！`;
  }
  if (platform === "toutiao") {
    return `关于「${topic}」，你有什么建议或想了解的现场细节？欢迎在评论区留言，我们会持续跟进解答。`;
  }
  if (platform === "xiaohongshu") {
    return `如果你也关心「${topic}」，欢迎点赞收藏这篇笔记，或者在评论区聊聊你的想法和建议，一起让更多温暖被看见。`;
  }
  return `如果这篇文章让你对「${topic}」多了一点了解，欢迎点亮「在看」或转发给身边的朋友。每一份关注，都是推动改变的开始。`;
}

function buildCharityTags(
  platform: PlatformId,
  topic: string,
  kwList: string[],
  scenarioLabel: string,
  trendInsights?: DouyinTrendInsights,
): string[] {
  const cleanTopic = topic.replace(/[#\s]/g, "").slice(0, 12);
  const trendTags = (trendInsights?.hotKeywords ?? [])
    .map((k) => k.replace(/[#\s]/g, ""))
    .filter(Boolean)
    .slice(0, 2);

  const base = [
    cleanTopic,
    scenarioLabel,
    ...kwList.map((k) => k.replace(/[#\s]/g, "")),
    ...trendTags,
  ].filter(Boolean);

  if (platform === "douyin") {
    base.push("微光公益", "传递正能量");
  } else if (platform === "toutiao") {
    base.push("公益行动", "温暖记录");
  } else if (platform === "xiaohongshu") {
    base.push("公益日常", "温暖瞬间");
  } else {
    base.push("公益传播", "社会关爱");
  }

  return Array.from(new Set(base)).slice(0, 5);
}
