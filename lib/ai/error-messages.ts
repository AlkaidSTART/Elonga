/**
 * Unified AI & network error translator (Chinese-first).
 * Used by both server API routes and client workspaces so users never see raw English JSON or fetch errors.
 */

export type AiErrorContext = "text" | "image" | "general";

const HAS_CHINESE_RE = /[\u4e00-\u9fff]/;

function extractProviderDetail(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";

  // Attempt to parse JSON error bodies from OpenAI / DeepSeek / Anthropic / Volcengine Ark
  const jsonStart = trimmed.indexOf("{");
  if (jsonStart !== -1) {
    const candidate = trimmed.slice(jsonStart);
    try {
      const parsed = JSON.parse(candidate) as Record<string, unknown>;
      const errObj =
        parsed.error && typeof parsed.error === "object"
          ? (parsed.error as Record<string, unknown>)
          : parsed;
      const parts = [errObj.code, errObj.type, errObj.message, parsed.message]
        .filter((v): v is string => typeof v === "string" && v.trim().length > 0)
        .map((v) => v.trim());
      if (parts.length > 0) {
        return parts.join(" ");
      }
    } catch {
      // Fall through to raw string matching
    }
  }

  return trimmed;
}

function matchSemanticError(text: string, status?: number, context: AiErrorContext = "general"): string | null {
  const lower = text.toLowerCase();

  // Authentication / API key errors
  if (
    lower.includes("invalid_api_key") ||
    lower.includes("invalid api key") ||
    lower.includes("incorrect api key") ||
    lower.includes("authentication fails") ||
    lower.includes("authentication_error") ||
    lower.includes("invalid x-api-key") ||
    lower.includes("unauthorized") ||
    (lower.includes("api key") && (lower.includes("invalid") || lower.includes("missing")))
  ) {
    return status
      ? `鉴权失败（${status}）：API Key 无效、已过期或格式有误，请检查密钥配置`
      : "鉴权失败：API Key 无效、已过期或格式有误，请检查密钥配置";
  }

  // Quota / Balance errors
  if (
    lower.includes("insufficient_balance") ||
    lower.includes("insufficient balance") ||
    lower.includes("insufficient_quota") ||
    lower.includes("exceeded your current quota") ||
    lower.includes("account balance") ||
    lower.includes("billing") ||
    lower.includes("arrears")
  ) {
    return status
      ? `账户余额不足或额度已用尽（${status}），请前往模型服务商控制台充值后重试`
      : "账户余额不足或额度已用尽，请前往模型服务商控制台充值后重试";
  }

  // Model / Endpoint ID not found
  if (
    lower.includes("model_not_found") ||
    lower.includes("model not exist") ||
    lower.includes("invalidendpointormodel") ||
    lower.includes("does not exist") ||
    lower.includes("not_found_error") ||
    (lower.includes("model") && lower.includes("not found"))
  ) {
    if (context === "image") {
      return status
        ? `生图模型或推理接入点 ID 不存在（${status}），请核对模型名或火山方舟接入点 ID（如 ep-xxxx）`
        : "生图模型或推理接入点 ID 不存在，请核对模型名或火山方舟接入点 ID（如 ep-xxxx）";
    }
    return status
      ? `模型名称不存在或当前密钥无权访问（${status}），请检查模型名称是否正确`
      : "模型名称不存在或当前密钥无权访问，请检查模型名称是否正确";
  }

  // Rate limit
  if (
    lower.includes("rate_limit") ||
    lower.includes("rate limit") ||
    lower.includes("too many requests") ||
    lower.includes("throttl")
  ) {
    return status
      ? `请求频率超出限制（${status}），请稍等片刻后重试`
      : "请求频率超出限制，请稍等片刻后重试";
  }

  // Context length
  if (
    lower.includes("context_length_exceeded") ||
    lower.includes("maximum context length") ||
    lower.includes("too many tokens")
  ) {
    return "输入内容超出模型最大上下文长度，请适当精简内容后重试";
  }

  // Content moderation / safety
  if (
    lower.includes("content_policy") ||
    lower.includes("content_filter") ||
    lower.includes("content exists risk") ||
    lower.includes("safety") ||
    lower.includes("inappropriate")
  ) {
    return "请求内容触发了服务商安全审核策略，请调整文案或提示词后重试";
  }

  // Endpoint / method mismatch
  if (
    lower.includes("method not allowed") ||
    lower.includes("405") ||
    (context === "image" && (lower.includes("multipart") || lower.includes("invalid content-type")))
  ) {
    return context === "image"
      ? "生图接口格式不匹配，请尝试切换接口路径（/images/edits 或 /images/generations）"
      : "接口请求方法不受支持，请检查 Base URL、请求协议与接口路径是否正确";
  }

  // Network & runtime errors
  if (
    lower.includes("aborterror") ||
    lower.includes("aborted") ||
    lower.includes("etimedout") ||
    lower.includes("timeout") ||
    lower.includes("timed out")
  ) {
    return "请求超时，请检查网络连接、Base URL 或自定义端口是否正确";
  }

  if (lower.includes("enotfound") || lower.includes("getaddrinfo")) {
    return "域名解析失败，请检查 Base URL 地址拼写是否正确";
  }

  if (lower.includes("econnrefused")) {
    return "连接被目标服务器拒绝，请确认模型服务已启动且端口号填写正确";
  }

  if (lower.includes("econnreset") || lower.includes("socket hang up")) {
    return "网络连接被远端意外中断，请稍后重试";
  }

  if (
    lower.includes("certificate") ||
    lower.includes("unable_to_verify_leaf_signature") ||
    lower.includes("self_signed") ||
    lower.includes("cert_")
  ) {
    return "SSL/TLS 证书校验失败，请检查目标服务的 HTTPS 证书配置";
  }

  if (
    lower.includes("failed to fetch") ||
    lower.includes("fetch failed") ||
    lower.includes("load failed") ||
    lower.includes("networkerror") ||
    lower.includes("network request failed")
  ) {
    return "网络连接失败，无法访问目标接口，请检查网络、代理或服务地址";
  }

  if (
    lower.includes("unexpected token") ||
    lower.includes("unexpected end of json") ||
    (lower.includes("json") && lower.includes("parse"))
  ) {
    return "接口返回了非标准 JSON 数据，请检查 Base URL、请求协议或接口路径是否正确";
  }

  if (lower.includes("invalid url")) {
    return "Base URL 格式不正确，请以 http:// 或 https:// 开头";
  }

  return null;
}

export function formatHttpErrorMessage(
  status: number,
  rawBody = "",
  context: AiErrorContext = "general",
): string {
  const detail = extractProviderDetail(rawBody);
  const semantic = matchSemanticError(detail, status, context);
  if (semantic) {
    return semantic;
  }

  switch (status) {
    case 400:
      return context === "image"
        ? "生图请求参数有误（400），请检查模型名称/接入点 ID 与接口路径（/images/edits 或 /images/generations）"
        : "请求参数格式有误（400），请检查模型名称、请求协议或接口路径是否匹配";
    case 401:
      return "鉴权失败（401）：API Key 无效或未通过校验，请检查密钥配置";
    case 402:
      return "账户余额不足（402），请前往模型服务商控制台检查额度或充值";
    case 403:
      return "访问被拒绝（403）：当前 API Key 无权调用该模型或接口";
    case 404:
      return context === "image"
        ? "生图接口或模型不存在（404），请检查 Base URL、模型/接入点 ID 及接口路径（/images/edits 或 /images/generations）"
        : "接口地址或模型不存在（404），请检查 Base URL、接口路径与模型名称";
    case 405:
      return "请求方法不受支持（405），请检查 Base URL 与自定义接口路径是否正确";
    case 408:
      return "接口响应超时（408），请稍后重试或检查网络连通性";
    case 413:
      return "请求内容体积过大（413），请压缩图片或精简输入内容后重试";
    case 422:
      return "请求参数校验未通过（422），请核对模型名称、接入点 ID 或接口格式";
    case 429:
      return "请求过于频繁或已触发限流（429），请稍等片刻后重试";
    case 500:
      return "模型服务商内部异常（500），请稍后重试";
    case 502:
      return "上游网关响应异常（502），请检查服务地址或稍后重试";
    case 503:
      return "模型服务暂时不可用或负载过高（503），请稍后重试";
    case 504:
      return "上游网关响应超时（504），请稍后重试";
    default:
      return context === "image"
        ? `生图服务返回异常（HTTP ${status}），请检查服务配置或稍后重试`
        : `模型接口调用失败（HTTP ${status}），请检查配置或稍后重试`;
  }
}

export function formatAiErrorMessage(
  error: unknown,
  fallback = "请求失败，请检查模型配置或网络连接后重试",
  context: AiErrorContext = "general",
): string {
  const raw =
    error instanceof Error
      ? error.name === "AbortError"
        ? "AbortError"
        : error.message
      : typeof error === "string"
        ? error
        : "";

  const trimmed = raw.trim();
  if (!trimmed) return fallback;

  // Detect wrapped HTTP status patterns like "大模型接口调用失败 (401): {...}"
  const statusMatch = trimmed.match(/\((\d{3})\)\s*[:：]\s*([\s\S]*)$/);
  if (statusMatch) {
    const status = Number(statusMatch[1]);
    const body = statusMatch[2] ?? "";
    return formatHttpErrorMessage(status, body, context);
  }

  // Check semantic / network patterns (works for both English errors and mixed strings)
  const semantic = matchSemanticError(extractProviderDetail(trimmed), undefined, context);
  if (semantic) {
    return semantic;
  }

  // Already readable Chinese message without raw JSON payload
  if (HAS_CHINESE_RE.test(trimmed) && !trimmed.includes("{")) {
    return trimmed;
  }

  return fallback;
}
