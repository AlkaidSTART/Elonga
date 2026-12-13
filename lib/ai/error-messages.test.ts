import { describe, expect, it } from "vitest";
import { formatAiErrorMessage, formatHttpErrorMessage } from "./error-messages";

describe("formatHttpErrorMessage", () => {
  it("translates OpenAI / DeepSeek invalid API key JSON errors to Chinese", () => {
    const msg = formatHttpErrorMessage(
      401,
      JSON.stringify({
        error: {
          message: "Authentication Fails, Your api key: **** is invalid",
          type: "authentication_error",
          code: "invalid_api_key",
        },
      }),
      "text",
    );
    expect(msg).toContain("鉴权失败（401）");
    expect(msg).toContain("API Key");
  });

  it("translates insufficient balance errors", () => {
    const msg = formatHttpErrorMessage(
      402,
      JSON.stringify({ error: { message: "Insufficient Balance" } }),
      "text",
    );
    expect(msg).toContain("余额不足");
  });

  it("translates model or endpoint not found errors with image context", () => {
    const msg = formatHttpErrorMessage(
      404,
      JSON.stringify({
        error: {
          code: "InvalidEndpointOrModel.NotFound",
          message: "The model or endpoint does not exist",
        },
      }),
      "image",
    );
    expect(msg).toContain("生图模型或推理接入点 ID 不存在");
    expect(msg).toContain("ep-xxxx");
  });

  it("falls back to clean Chinese status descriptions when body is empty", () => {
    expect(formatHttpErrorMessage(429, "", "text")).toContain("限流（429）");
    expect(formatHttpErrorMessage(503, "", "text")).toContain("暂时不可用");
  });
});

describe("formatAiErrorMessage", () => {
  it("translates browser and Node network errors to Chinese", () => {
    expect(formatAiErrorMessage(new Error("Failed to fetch"))).toContain("网络连接失败");
    expect(formatAiErrorMessage(new Error("fetch failed"))).toContain("网络连接失败");
    expect(formatAiErrorMessage(new Error("getaddrinfo ENOTFOUND api.example.com"))).toContain(
      "域名解析失败",
    );
    expect(formatAiErrorMessage(new Error("connect ECONNREFUSED 127.0.0.1:11434"))).toContain(
      "连接被目标服务器拒绝",
    );

    const abortErr = new Error("This operation was aborted");
    abortErr.name = "AbortError";
    expect(formatAiErrorMessage(abortErr)).toContain("请求超时");
  });

  it("translates wrapped HTTP error strings containing raw English JSON", () => {
    const wrapped =
      '大模型接口调用失败 (401): {"error":{"message":"Incorrect API key provided"}}';
    const msg = formatAiErrorMessage(wrapped, "默认失败", "text");
    expect(msg).toContain("鉴权失败（401）");
    expect(msg).not.toContain("Incorrect API key");
  });

  it("preserves clean Chinese messages as-is", () => {
    expect(formatAiErrorMessage("请先填写 Base URL 再测试连通性")).toBe(
      "请先填写 Base URL 再测试连通性",
    );
  });

  it("falls back to Chinese fallback for unknown English errors", () => {
    expect(formatAiErrorMessage(new Error("Some weird upstream failure"), "自定义兜底提示")).toBe(
      "自定义兜底提示",
    );
  });
});
