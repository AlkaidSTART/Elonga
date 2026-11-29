export const PUBLIC_HOME_PATH = "/";
export const DEFAULT_WORKSPACE_PATH = "/dashboard";

export function getSafeRedirectPath(raw: string | null | undefined): string {
  if (
    !raw ||
    !raw.startsWith("/") ||
    raw.startsWith("//") ||
    raw === PUBLIC_HOME_PATH ||
    raw.startsWith("/?") ||
    raw.startsWith("/#") ||
    raw.startsWith("/login")
  ) {
    return DEFAULT_WORKSPACE_PATH;
  }
  return raw;
}

/**
 * Perform a full-page navigation for auth boundary transitions (login / logout).
 * Using a hard navigation clears Next.js client Router Cache, cached RSC payloads,
 * and in-memory client component state so stale auth/loading states never leak across sessions.
 */
export function performHardAuthNavigation(
  targetPath: string,
  locationLike?: Pick<Location, "replace">,
): void {
  const safeTarget =
    targetPath.startsWith("/") && !targetPath.startsWith("//") ? targetPath : "/login";

  if (locationLike) {
    locationLike.replace(safeTarget);
    return;
  }

  if (typeof window !== "undefined" && window.location) {
    window.location.replace(safeTarget);
  }
}

/**
 * Perform a full-page navigation when entering the authenticated workspace from the public website.
 * Uses location.assign (preserving browser back history to the public site) while bypassing client
 * Router Cache so proxy.ts always performs a fresh server-side session check.
 */
export function performWorkspaceEntryNavigation(
  targetPath: string = DEFAULT_WORKSPACE_PATH,
  locationLike?: Pick<Location, "assign">,
): void {
  const safeTarget = getSafeRedirectPath(targetPath);

  if (locationLike) {
    locationLike.assign(safeTarget);
    return;
  }

  if (typeof window !== "undefined" && window.location) {
    window.location.assign(safeTarget);
  }
}
