import { NextResponse } from "next/server";
import { callTextModel, type TextApiFormat } from "@/lib/ai/model-client";
import type { AutoRedactCategory } from "@/lib/auto-redact";
import { parseVisionRedactionRegions } from "@/lib/auto-redact-parser";

interface AutoRedactRequest {
  imageBase64: string;
  width: number;
  height: number;
  categories: AutoRedactCategory[];
  modelConfig?: {
    apiKey?: string;
    baseUrl?: string;
    port?: string;
    endpointPath?: string;
    apiFormat?: TextApiFormat;
    model?: string;
  };
}

const CATEGORY_DESCRIPTIONS: Record<AutoRedactCategory, string> = {
  text: "sensitive text such as phone numbers, order IDs, addresses, license plates, ID card numbers, usernames, and emails",
  face: "tight human face bounding boxes covering forehead/eyebrows down to chin and cheek-to-cheek (exclude extra hair, shoulders, and background)",
  qrcode: "QR codes, barcodes, or mini-program codes",
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as AutoRedactRequest;
    const { imageBase64, width, height, categories, modelConfig } = body;

    if (!imageBase64 || !width || !height) {
      return NextResponse.json({ error: "缺少图片或尺寸数据" }, { status: 400 });
    }

    const clientApiKey = modelConfig?.apiKey?.trim() || "";
    const serverApiKey = process.env.VISION_API_KEY?.trim() || process.env.OPENAI_API_KEY?.trim() || "";
    const usingClientConfig = Boolean(clientApiKey);
    const apiKey = usingClientConfig ? clientApiKey : serverApiKey;

    // Only use remote vision detection if a vision API key is explicitly configured
    if (!apiKey) {
      return NextResponse.json({ fallback: true, mode: "local", reason: "missing_key" });
    }

    const baseUrl = (
      (usingClientConfig ? modelConfig?.baseUrl?.trim() : undefined) ||
      process.env.VISION_BASE_URL ||
      "https://api.openai.com/v1"
    ).replace(/\/+$/, "");

    const model =
      (usingClientConfig ? modelConfig?.model?.trim() : undefined) ||
      process.env.VISION_MODEL ||
      "gpt-4o-mini";

    // Skip if configured model is a known text-only DeepSeek model
    const normalizedModel = model.toLowerCase();
    if (
      normalizedModel.includes("deepseek-chat") ||
      normalizedModel.includes("deepseek-flash") ||
      normalizedModel.includes("deepseek-reasoner")
    ) {
      return NextResponse.json({ fallback: true, mode: "local", reason: "text_only_model" });
    }

    const targetDesc = categories
      .map((c) => CATEGORY_DESCRIPTIONS[c])
      .filter(Boolean)
      .join("; ");

    const prompt = `Detect privacy-sensitive regions in this image (${targetDesc}).
Return ONLY a valid JSON array of objects with normalized coordinates in [0, 1000] where (0,0) is top-left and (1000,1000) is bottom-right:
[{"category":"text"|"face"|"qrcode","label":"short Chinese label","x":number,"y":number,"w":number,"h":number}]
If nothing is found, return [].`;

    const { text: rawText } = await callTextModel({
      apiKey,
      baseUrl,
      port: usingClientConfig ? modelConfig?.port : undefined,
      endpointPath: usingClientConfig ? modelConfig?.endpointPath : undefined,
      apiFormat: usingClientConfig ? modelConfig?.apiFormat : "openai-chat",
      model,
      userPrompt: prompt,
      imageBase64,
      temperature: 0,
      timeoutMs: 30000,
    });

    const regions = parseVisionRedactionRegions(rawText, width, height, categories);
    if (regions === null) {
      return NextResponse.json({ fallback: true, mode: "local", reason: "parse_failed" });
    }

    return NextResponse.json({ regions, mode: "ai" });
  } catch {
    return NextResponse.json({ fallback: true, mode: "local", reason: "api_error" });
  }
}
