import { NextResponse } from "next/server";
import { formatAiErrorMessage, formatHttpErrorMessage } from "@/lib/ai/error-messages";
import {
  callTextModel,
  DEFAULT_IMAGE_ENDPOINT_PATH,
  DEFAULT_IMAGE_MODEL,
  DEFAULT_TEXT_MODEL,
  getTextApiFormatMeta,
  inferImageRequestMode,
  isTextApiFormat,
  resolveBaseUrlWithPort,
  resolveModelEndpointUrl,
  type TextApiFormat,
} from "@/lib/ai/model-client";

interface ModelTestRequest {
  target: "text" | "image";
  apiKey?: string;
  baseUrl?: string;
  port?: string;
  endpointPath?: string;
  apiFormat?: TextApiFormat;
  model?: string;
}

function getServerTextApiKey(): string {
  return (
    process.env.DEEPSEEK_API_KEY?.trim() ||
    process.env.TEXT_API_KEY?.trim() ||
    process.env.OPENAI_API_KEY?.trim() ||
    ""
  );
}

function getServerImageApiKey(): string {
  return (
    process.env.IMAGE_API_KEY?.trim() ||
    process.env.ARK_API_KEY?.trim() ||
    process.env.OPENAI_API_KEY?.trim() ||
    ""
  );
}

export async function GET() {
  return NextResponse.json({
    text: {
      serverConfigured: Boolean(getServerTextApiKey()),
      defaultModel: process.env.DEEPSEEK_MODEL?.trim() || DEFAULT_TEXT_MODEL,
    },
    image: {
      serverConfigured: Boolean(getServerImageApiKey()),
      defaultModel: process.env.IMAGE_MODEL?.trim() || DEFAULT_IMAGE_MODEL,
    },
  });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ModelTestRequest;
    const target = body.target === "image" ? "image" : "text";
    const clientApiKey = body.apiKey?.trim() ?? "";
    const serverApiKey = target === "image" ? getServerImageApiKey() : getServerTextApiKey();
    const apiKey = clientApiKey || serverApiKey;
    const keySource: "client" | "server" | "none" = clientApiKey
      ? "client"
      : serverApiKey
        ? "server"
        : "none";

    const baseUrl =
      body.baseUrl?.trim() ||
      (target === "image"
        ? process.env.IMAGE_BASE_URL?.trim() || process.env.ARK_BASE_URL?.trim() || ""
        : process.env.DEEPSEEK_BASE_URL?.trim() || process.env.TEXT_BASE_URL?.trim() || "");
    const port = body.port?.trim() ?? "";
    const endpointPath = body.endpointPath?.trim() ?? "";
    const model =
      body.model?.trim() ||
      (target === "image"
        ? process.env.IMAGE_MODEL?.trim() || ""
        : process.env.DEEPSEEK_MODEL?.trim() || "");

    if (!apiKey) {
      return NextResponse.json(
        {
          ok: false,
          error: "请先填写 API Key（或由管理员在服务端环境变量配置托管密钥）后再测试连通性",
        },
        { status: 400 },
      );
    }

    if (!baseUrl) {
      return NextResponse.json(
        { ok: false, error: "请先填写 Base URL 再测试连通性" },
        { status: 400 },
      );
    }

    if (!model) {
      return NextResponse.json(
        {
          ok: false,
          error:
            target === "image"
              ? "请先填写生图模型名称或推理接入点 ID 再测试连通性"
              : "请先填写模型名称再测试连通性",
        },
        { status: 400 },
      );
    }

    const keySourceSuffix = keySource === "server" ? "，使用服务端托管密钥" : "";

    if (target === "text") {
      const apiFormat: TextApiFormat = isTextApiFormat(body.apiFormat)
        ? body.apiFormat
        : "openai-chat";
      const formatMeta = getTextApiFormatMeta(apiFormat);
      const endpointUrl = resolveModelEndpointUrl({
        baseUrl,
        port,
        endpointPath,
        defaultPath: formatMeta.defaultPath,
      });

      const startedAt = Date.now();
      try {
        const result = await callTextModel({
          apiKey,
          baseUrl,
          port,
          endpointPath,
          apiFormat,
          model,
          userPrompt: "Reply with OK",
          temperature: 0,
          maxTokens: 16,
          timeoutMs: 15000,
        });

        return NextResponse.json({
          ok: true,
          target,
          keySource,
          format: result.format,
          endpointUrl: result.endpointUrl,
          latencyMs: result.latencyMs,
          message: `连通成功（${formatMeta.label}${keySourceSuffix}）`,
          replyPreview: result.text.trim().slice(0, 60),
        });
      } catch (err) {
        const latencyMs = Date.now() - startedAt;
        const message = formatAiErrorMessage(
          err,
          "连接测试失败，请检查地址、端口、协议或 API Key",
          "text",
        );
        return NextResponse.json(
          {
            ok: false,
            target,
            keySource,
            format: apiFormat,
            endpointUrl,
            latencyMs,
            error: message,
          },
          { status: 200 },
        );
      }
    }

    // Image model connectivity test (avoid spending generation credits)
    const endpointUrl = resolveModelEndpointUrl({
      baseUrl,
      port,
      endpointPath,
      defaultPath: DEFAULT_IMAGE_ENDPOINT_PATH,
    });
    const requestMode = inferImageRequestMode(endpointUrl);
    const modeLabel = requestMode === "json" ? "JSON 接口" : "表单接口";
    const baseWithPort = resolveBaseUrlWithPort(baseUrl, port);
    const modelsUrl = `${baseWithPort}/models`;

    const startedAt = Date.now();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);

    try {
      const modelsRes = await fetch(modelsUrl, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
        signal: controller.signal,
      });

      const latencyMs = Date.now() - startedAt;

      if (modelsRes.ok) {
        return NextResponse.json({
          ok: true,
          target,
          keySource,
          endpointUrl,
          latencyMs,
          message: `生图服务鉴权与连通性正常（${modeLabel}${keySourceSuffix}）`,
        });
      }

      if (modelsRes.status === 401 || modelsRes.status === 403) {
        const errText = await modelsRes.text().catch(() => "");
        return NextResponse.json({
          ok: false,
          target,
          keySource,
          endpointUrl,
          latencyMs,
          error: formatHttpErrorMessage(modelsRes.status, errText, "image"),
        });
      }

      // Some image proxies do not expose /models; probe the resolved image endpoint directly
      const probeRes = await fetch(endpointUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({ model }),
        signal: controller.signal,
      });

      const totalLatencyMs = Date.now() - startedAt;

      if (probeRes.status === 401 || probeRes.status === 403) {
        const errText = await probeRes.text().catch(() => "");
        return NextResponse.json({
          ok: false,
          target,
          keySource,
          endpointUrl,
          latencyMs: totalLatencyMs,
          error: formatHttpErrorMessage(probeRes.status, errText, "image"),
        });
      }

      if (probeRes.ok || probeRes.status === 400 || probeRes.status === 422) {
        return NextResponse.json({
          ok: true,
          target,
          keySource,
          endpointUrl,
          latencyMs: totalLatencyMs,
          message: `生图端点已连通（${modeLabel}，鉴权通过${keySourceSuffix}）`,
        });
      }

      const errText = await probeRes.text().catch(() => "");
      return NextResponse.json({
        ok: false,
        target,
        keySource,
        endpointUrl,
        latencyMs: totalLatencyMs,
        error: formatHttpErrorMessage(probeRes.status, errText, "image"),
      });
    } catch (err) {
      const latencyMs = Date.now() - startedAt;
      const message =
        err instanceof Error && err.name === "AbortError"
          ? "连接超时（>12秒），请检查地址与端口"
          : formatAiErrorMessage(err, "生图接口连接失败，请检查地址、端口与网络", "image");
      return NextResponse.json({
        ok: false,
        target,
        keySource,
        endpointUrl,
        latencyMs,
        error: message,
      });
    } finally {
      clearTimeout(timer);
    }
  } catch (err) {
    const message = formatAiErrorMessage(err, "测试请求参数异常，请检查配置");
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }
}
