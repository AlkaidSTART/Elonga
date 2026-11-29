import { describe, expect, it, vi } from "vitest";
import {
  DEFAULT_WORKSPACE_PATH,
  getSafeRedirectPath,
  performHardAuthNavigation,
  performWorkspaceEntryNavigation,
} from "@/lib/auth/client-navigation";

describe("getSafeRedirectPath", () => {
  it("falls back to workspace dashboard for empty, root, external, protocol-relative, or login paths", () => {
    expect(getSafeRedirectPath(null)).toBe(DEFAULT_WORKSPACE_PATH);
    expect(getSafeRedirectPath(undefined)).toBe(DEFAULT_WORKSPACE_PATH);
    expect(getSafeRedirectPath("")).toBe(DEFAULT_WORKSPACE_PATH);
    expect(getSafeRedirectPath("/")).toBe(DEFAULT_WORKSPACE_PATH);
    expect(getSafeRedirectPath("/?from=home")).toBe(DEFAULT_WORKSPACE_PATH);
    expect(getSafeRedirectPath("/#about")).toBe(DEFAULT_WORKSPACE_PATH);
    expect(getSafeRedirectPath("https://evil.example.com")).toBe(DEFAULT_WORKSPACE_PATH);
    expect(getSafeRedirectPath("//evil.example.com")).toBe(DEFAULT_WORKSPACE_PATH);
    expect(getSafeRedirectPath("/login")).toBe(DEFAULT_WORKSPACE_PATH);
    expect(getSafeRedirectPath("/login?redirect=/profile")).toBe(DEFAULT_WORKSPACE_PATH);
  });

  it("preserves safe in-app workspace redirect paths", () => {
    expect(getSafeRedirectPath("/dashboard")).toBe("/dashboard");
    expect(getSafeRedirectPath("/profile")).toBe("/profile");
    expect(getSafeRedirectPath("/workflow?tab=draft")).toBe("/workflow?tab=draft");
  });
});

describe("performHardAuthNavigation", () => {
  it("calls location.replace with safe relative target paths", () => {
    const replace = vi.fn();
    performHardAuthNavigation("/login", { replace });
    expect(replace).toHaveBeenCalledWith("/login");

    performHardAuthNavigation("/profile?tab=security", { replace });
    expect(replace).toHaveBeenCalledWith("/profile?tab=security");
  });

  it("falls back to /login when target path is unsafe", () => {
    const replace = vi.fn();
    performHardAuthNavigation("https://evil.example.com", { replace });
    expect(replace).toHaveBeenCalledWith("/login");

    performHardAuthNavigation("//evil.example.com", { replace });
    expect(replace).toHaveBeenCalledWith("/login");
  });
});

describe("performWorkspaceEntryNavigation", () => {
  it("calls location.assign with the default workspace path", () => {
    const assign = vi.fn();
    performWorkspaceEntryNavigation(undefined, { assign });
    expect(assign).toHaveBeenCalledWith(DEFAULT_WORKSPACE_PATH);
  });

  it("sanitizes unsafe workspace entry targets back to the default dashboard", () => {
    const assign = vi.fn();
    performWorkspaceEntryNavigation("https://evil.example.com", { assign });
    expect(assign).toHaveBeenCalledWith(DEFAULT_WORKSPACE_PATH);

    performWorkspaceEntryNavigation("/", { assign });
    expect(assign).toHaveBeenCalledWith(DEFAULT_WORKSPACE_PATH);
  });
});
