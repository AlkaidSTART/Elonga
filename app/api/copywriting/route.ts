import { NextResponse } from "next/server";
import { formatAiErrorMessage } from "@/lib/ai/error-messages";
import type { ContentTypeId, PlatformId, ToneId, WordCountId } from "@/lib/platforms";
import { runCopywritingSkillsWorkflow } from "@/lib/skills";
import type { DouyinTrendInsights, ModelConfigPayload } from "@/lib/skills/types";
import type { ActivityContextPayload } from "@/lib/organization";

interface RequestPayload {
  platform: PlatformId;
  contentType?: ContentTypeId;
  tone?: ToneId;
  wordCount?: WordCountId;
  topic: string;
  keywords?: string;
  targetAudience?: string;
  activityContext?: ActivityContextPayload;
  trendInsights?: DouyinTrendInsights;
  imageCaptions?: string[];
  modelConfig?: ModelConfigPayload;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as RequestPayload;
    const {
      platform = "douyin",
      contentType = "story",
      tone = "warm",
      wordCount = "medium",
      topic,
      keywords,
      targetAudience,
      activityContext,
      trendInsights,
      imageCaptions,
      modelConfig,
    } = body;

    if (!topic || !topic.trim()) {
      return NextResponse.json({ error: "请输入文案主题或核心内容" }, { status: 400 });
    }

    const workflowOutput = await runCopywritingSkillsWorkflow({
      platform,
      contentType,
      tone,
      wordCount,
      topic,
      keywords,
      targetAudience,
      activityContext,
      trendInsights,
      imageCaptions,
      modelConfig,
    });

    return NextResponse.json({
      result: workflowOutput.result,
      trendInsights: workflowOutput.trendInsights,
      skillTraces: workflowOutput.skillTraces,
    });
  } catch (err) {
    const raw = err instanceof Error ? err.message : "";
    const message = formatAiErrorMessage(err, "生成文案失败，请检查模型配置或稍后重试", "text");
    const status =
      raw.includes("大模型接口调用失败") ||
      raw.includes("格式异常") ||
      message.includes("鉴权失败") ||
      message.includes("模型名称")
        ? 502
        : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
