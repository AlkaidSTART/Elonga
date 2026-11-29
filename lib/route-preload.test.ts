import { describe, expect, it, vi } from "vitest";
import { createRoutePreloader, normalizeRoutePathname } from "./route-preload";

describe("route-preload", () => {
  it("normalizes pathnames by stripping query strings, hashes, and trailing slashes", () => {
    expect(normalizeRoutePathname("/")).toBe("/");
    expect(normalizeRoutePathname("/workflow/")).toBe("/workflow");
    expect(normalizeRoutePathname("/workflow?activityId=act_1#top")).toBe("/workflow");
    expect(normalizeRoutePathname("/reports/?tab=archive")).toBe("/reports");
    expect(normalizeRoutePathname("")).toBe("/");
  });

  it("deduplicates repeated preload calls for the same route", () => {
    const workflowLoader = vi.fn().mockResolvedValue({});
    const reportsLoader = vi.fn().mockResolvedValue({});
    const preload = createRoutePreloader({
      "/workflow": workflowLoader,
      "/reports": reportsLoader,
    });

    expect(preload("/workflow")).toBe(true);
    expect(preload("/workflow?activityId=123")).toBe(false);
    expect(preload("/workflow/")).toBe(false);
    expect(workflowLoader).toHaveBeenCalledTimes(1);

    expect(preload("/reports")).toBe(true);
    expect(reportsLoader).toHaveBeenCalledTimes(1);

    expect(preload("/unknown")).toBe(false);
  });

  it("evicts failed loads from the cache so subsequent preloads can retry", async () => {
    const flakyLoader = vi
      .fn<() => Promise<unknown>>()
      .mockRejectedValueOnce(new Error("chunk failed"))
      .mockResolvedValueOnce({ ok: true });

    const preload = createRoutePreloader({ "/analytics": flakyLoader });

    expect(preload("/analytics")).toBe(true);
    expect(preload("/analytics")).toBe(false);

    // Allow rejection handler to clear cache
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(preload("/analytics")).toBe(true);
    expect(flakyLoader).toHaveBeenCalledTimes(2);
  });
});
