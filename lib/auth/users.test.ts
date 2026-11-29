import { describe, expect, it } from "vitest";
import { authenticateUser } from "@/lib/auth/users";

describe("authenticateUser admin demo account", () => {
  it("authenticates the default admin demo account by email or username", async () => {
    const byEmail = await authenticateUser("admin@elonga.cn", "elonga2026");
    expect(byEmail).not.toBeNull();
    expect(byEmail?.id).toBe("usr_admin_01");
    expect(byEmail?.email).toBe("admin@elonga.cn");

    const byUsername = await authenticateUser("admin", "elonga2026");
    expect(byUsername?.id).toBe("usr_admin_01");
  });

  it("rejects invalid password for the admin account", async () => {
    const result = await authenticateUser("admin@elonga.cn", "wrong-password");
    expect(result).toBeNull();
  });
});
