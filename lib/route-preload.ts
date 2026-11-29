export type RouteChunkLoader = () => Promise<unknown>;

export function normalizeRoutePathname(href: string): string {
  const pathOnly = href.split(/[?#]/)[0] ?? "";
  if (!pathOnly || pathOnly === "/") return "/";
  return pathOnly.endsWith("/") ? pathOnly.slice(0, -1) : pathOnly;
}

/**
 * Create a deduplicated route chunk preloader for hover/focus warm-loading.
 * Failed loads are evicted from the cache so subsequent attempts can retry.
 */
export function createRoutePreloader(
  loaders: Record<string, RouteChunkLoader>,
  cache: Set<string> = new Set<string>(),
): (href: string) => boolean {
  return (href: string): boolean => {
    const normalized = normalizeRoutePathname(href);
    const loader = loaders[normalized];
    if (!loader || cache.has(normalized)) {
      return false;
    }

    cache.add(normalized);
    try {
      void Promise.resolve(loader()).catch(() => {
        cache.delete(normalized);
      });
    } catch {
      cache.delete(normalized);
    }
    return true;
  };
}
