import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { AUTH_COOKIE_NAME, signSessionJwt } from "@/lib/auth/jwt";
import { proxy } from "@/proxy";

const TEST_USER = {
  id: "usr_admin_01",
  email: "admin@elonga.cn",
  name: "林清禾",
  role: "主理人 / 管理员",
  orgName: "微光公益服务中心",
};

function createRequest(path: string, token?: string): NextRequest {
  const headers = new Headers();
  if (token) {
    headers.set("cookie", `${AUTH_COOKIE_NAME}=${token}`);
  }
  return new NextRequest(`http://localhost:3000${path}`, { headers });
}

describe("proxy route protection and public website entry", () => {
  it("allows unauthenticated visitors to view the public website root without redirecting to /login", async () => {
    const response = await proxy(createRequest("/"));
    expect(response.status).toBe(200);
    expect(response.headers.get("location")).toBeNull();
  });

  it("allows authenticated users to view the public website root directly", async () => {
    const token = await signSessionJwt(TEST_USER);
    const response = await proxy(createRequest("/", token));
    expect(response.status).toBe(200);
    expect(response.headers.get("location")).toBeNull();
  });

  it("redirects unauthenticated access to /dashboard to /login", async () => {
    const response = await proxy(createRequest("/dashboard"));
    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe("http://localhost:3000/login");
  });

  it("redirects unauthenticated access to nested workspace routes with redirect query", async () => {
    const response = await proxy(createRequest("/workflow?tab=draft"));
    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe(
      "http://localhost:3000/login?redirect=%2Fworkflow%3Ftab%3Ddraft",
    );
  });

  it("rejects invalid session tokens when entering /dashboard", async () => {
    const response = await proxy(createRequest("/dashboard", "invalid.jwt.token"));
    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe("http://localhost:3000/login");
  });

  it("allows authenticated users to re-enter /dashboard while preserving session", async () => {
    const token = await signSessionJwt(TEST_USER);
    const response = await proxy(createRequest("/dashboard", token));
    expect(response.status).toBe(200);
    expect(response.headers.get("location")).toBeNull();
  });

  it("redirects authenticated users on /login to /dashboard by default or safe redirect target", async () => {
    const token = await signSessionJwt(TEST_USER);

    const defaultRes = await proxy(createRequest("/login", token));
    expect(defaultRes.status).toBe(307);
    expect(defaultRes.headers.get("location")).toBe("http://localhost:3000/dashboard");

    const rootRedirectRes = await proxy(createRequest("/login?redirect=/", token));
    expect(rootRedirectRes.status).toBe(307);
    expect(rootRedirectRes.headers.get("location")).toBe("http://localhost:3000/dashboard");

    const profileRedirectRes = await proxy(createRequest("/login?redirect=/profile", token));
    expect(profileRedirectRes.status).toBe(307);
    expect(profileRedirectRes.headers.get("location")).toBe("http://localhost:3000/profile");
  });

  it("keeps /login, /api/auth/*, and /api/health accessible while protecting other API routes", async () => {
    const loginRes = await proxy(createRequest("/login"));
    expect(loginRes.status).toBe(200);

    const authApiRes = await proxy(createRequest("/api/auth/me"));
    expect(authApiRes.status).toBe(200);

    const healthRes = await proxy(createRequest("/api/health"));
    expect(healthRes.status).toBe(200);

    const protectedApiRes = await proxy(createRequest("/api/monthly-report"));
    expect(protectedApiRes.status).toBe(401);
  });
});
