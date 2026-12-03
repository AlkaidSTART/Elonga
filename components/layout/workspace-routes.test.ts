import { describe, expect, it } from "vitest";
import {
  WORKSPACE_NAV_GROUPS,
  WORKSPACE_ROUTES,
  resolveWorkspaceRoute,
} from "./workspace-routes";

describe("workspace-routes", () => {
  it("does not expose the removed publishing activity route", () => {
    expect(WORKSPACE_ROUTES.some((route) => route.href === "/activity")).toBe(false);
    expect(
      WORKSPACE_NAV_GROUPS.flatMap((group) => group.items).some(
        (route) => route.href === "/activity",
      ),
    ).toBe(false);
    expect(resolveWorkspaceRoute("/activity")).toBeUndefined();
  });
});
