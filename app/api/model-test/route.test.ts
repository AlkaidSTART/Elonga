import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET, POST } from "./route";

describe("/api/model-test", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    delete process.env.DEEPSEEK_API_KEY;
    delete process.env.TEXT_API_KEY;
    delete process.env.OPENAI_API_KEY;
    delete process.env.IMAGE_API_KEY;
    delete process.env.ARK_API_KEY;
    delete process.env.DEEPSEEK_MODEL;
    delete process.env.IMAGE_MODEL;
  });

  afterEach(() => {
    vi.restoreAllMocks();
    process.env = { ...originalEnv };
  });

  it("GET reports server-hosted key status without leaking keys", async () => {
    process.env.DEEPSEEK_API_KEY = "sk-secret-server-key";
    const res = await GET();
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.text.serverConfigured).toBe(true);
    expect(data.text.defaultModel).toBe("deepseek-flash");
    expect(data.image.serverConfigured).toBe(false);
    expect(JSON.stringify(data)).not.toContain("sk-secret-server-key");
  });

  it("POST falls back to server-hosted key when client apiKey is empty", async () => {
    process.env.DEEPSEEK_API_KEY = "sk-server-fallback";
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          choices: [{ message: { content: "OK" } }],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );

    const req = new Request("http://localhost:3000/api/model-test", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        target: "text",
        apiKey: "",
        baseUrl: "https://api.deepseek.com/v1",
        apiFormat: "openai-chat",
        model: "deepseek-flash",
      }),
    });

    const res = await POST(req);
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.ok).toBe(true);
    expect(data.keySource).toBe("server");
    expect(data.message).toContain("使用服务端托管密钥");
  });

  it("POST returns Chinese guidance when neither client nor server key is configured", async () => {
    const req = new Request("http://localhost:3000/api/model-test", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        target: "text",
        apiKey: "",
        baseUrl: "https://api.deepseek.com/v1",
        model: "deepseek-flash",
      }),
    });

    const res = await POST(req);
    const data = await res.json();

    expect(res.status).toBe(400);
    expect(data.ok).toBe(false);
    expect(data.error).toContain("服务端环境变量配置托管密钥");
  });
});
