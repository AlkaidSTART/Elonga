"use client";

import type { ComponentType } from "react";
import dynamic from "next/dynamic";
import {
  Building2,
  CalendarDays,
  FileBarChart2,
  History,
  Image as ImageIcon,
  Images,
  LayoutDashboard,
  PenTool,
  SlidersHorizontal,
  TrendingUp,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { WorkspaceViewFallback } from "@/components/layout/WorkspaceViewFallback";
import { DEFAULT_WORKSPACE_PATH } from "@/lib/auth/client-navigation";
import { createRoutePreloader, normalizeRoutePathname } from "@/lib/route-preload";

const ROUTE_CHUNK_LOADERS = {
  [DEFAULT_WORKSPACE_PATH]: () =>
    import("@/components/overview/OverviewWorkspace").then((mod) => mod.OverviewWorkspace),
  "/activity": () =>
    import("@/components/activity/ActivityWorkspace").then((mod) => mod.ActivityWorkspace),
  "/analytics": () =>
    import("@/components/analytics/AnalyticsWorkspace").then((mod) => mod.AnalyticsWorkspace),
  "/reports": () =>
    import("@/components/reports/ReportsWorkspace").then((mod) => mod.ReportsWorkspace),
  "/workflow": () =>
    import("@/components/workflow/ContentWorkflowWorkspace").then(
      (mod) => mod.ContentWorkflowWorkspace,
    ),
  "/image-studio": () =>
    import("@/components/image-studio/ImageStudioWorkspace").then(
      (mod) => mod.ImageStudioWorkspace,
    ),
  "/image-library": () =>
    import("@/components/image-library/ImageLibraryWorkspace").then(
      (mod) => mod.ImageLibraryWorkspace,
    ),
  "/organization": () =>
    import("@/components/organization/OrganizationWorkspace").then(
      (mod) => mod.OrganizationWorkspace,
    ),
  "/history": () =>
    import("@/components/history/HistoryWorkspace").then((mod) => mod.HistoryWorkspace),
  "/settings": () =>
    import("@/components/settings/SettingsWorkspace").then((mod) => mod.SettingsWorkspace),
  "/profile": () =>
    import("@/components/profile/ProfileWorkspace").then((mod) => mod.ProfileWorkspace),
} as const;

const OverviewWorkspace = dynamic(ROUTE_CHUNK_LOADERS[DEFAULT_WORKSPACE_PATH], {
  loading: WorkspaceViewFallback,
});

const ActivityWorkspace = dynamic(ROUTE_CHUNK_LOADERS["/activity"], {
  loading: WorkspaceViewFallback,
});

const AnalyticsWorkspace = dynamic(ROUTE_CHUNK_LOADERS["/analytics"], {
  loading: WorkspaceViewFallback,
});

const ReportsWorkspace = dynamic(ROUTE_CHUNK_LOADERS["/reports"], {
  loading: WorkspaceViewFallback,
});

const ContentWorkflowWorkspace = dynamic(ROUTE_CHUNK_LOADERS["/workflow"], {
  loading: WorkspaceViewFallback,
});

const ImageStudioWorkspace = dynamic(ROUTE_CHUNK_LOADERS["/image-studio"], {
  loading: WorkspaceViewFallback,
});

const ImageLibraryWorkspace = dynamic(ROUTE_CHUNK_LOADERS["/image-library"], {
  loading: WorkspaceViewFallback,
});

const OrganizationWorkspace = dynamic(ROUTE_CHUNK_LOADERS["/organization"], {
  loading: WorkspaceViewFallback,
});

const HistoryWorkspace = dynamic(ROUTE_CHUNK_LOADERS["/history"], {
  loading: WorkspaceViewFallback,
});

const SettingsWorkspace = dynamic(ROUTE_CHUNK_LOADERS["/settings"], {
  loading: WorkspaceViewFallback,
});

const ProfileWorkspace = dynamic(ROUTE_CHUNK_LOADERS["/profile"], {
  loading: WorkspaceViewFallback,
});

/**
 * Warm-load a workspace route's lazy JS chunk ahead of navigation (e.g. on link hover/focus).
 * Deduplicated so each route chunk is requested at most once per session.
 */
export const preloadWorkspaceRoute = createRoutePreloader(ROUTE_CHUNK_LOADERS);

export type WorkspaceNavGroupLabel = "总览" | "创作" | "资产" | "系统";

export interface WorkspaceRouteConfig {
  href: string;
  label: string;
  icon: LucideIcon;
  component: ComponentType;
  /** Sidebar navigation group. Routes without a group (e.g. /profile) are rendered in the layout but not listed in the main nav groups. */
  group?: WorkspaceNavGroupLabel;
  /** Whether the route must match pathname exactly (default: false, prefix match). */
  matchExact?: boolean;
  /** Whether the route renders edge-to-edge without outer max-width padding (e.g. split conversation workbench). */
  fullBleed?: boolean;
}

export const WORKSPACE_ROUTES: readonly WorkspaceRouteConfig[] = [
  {
    href: DEFAULT_WORKSPACE_PATH,
    label: "工作台概览",
    group: "总览",
    icon: LayoutDashboard,
    component: OverviewWorkspace,
    matchExact: true,
  },
  {
    href: "/activity",
    label: "发布活跃度",
    group: "总览",
    icon: CalendarDays,
    component: ActivityWorkspace,
  },
  {
    href: "/analytics",
    label: "流量分析",
    group: "总览",
    icon: TrendingUp,
    component: AnalyticsWorkspace,
    fullBleed: true,
  },
  {
    href: "/reports",
    label: "运营月报",
    group: "总览",
    icon: FileBarChart2,
    component: ReportsWorkspace,
  },
  {
    href: "/workflow",
    label: "内容创作",
    group: "创作",
    icon: PenTool,
    component: ContentWorkflowWorkspace,
  },
  {
    href: "/image-studio",
    label: "图片工坊",
    group: "创作",
    icon: ImageIcon,
    component: ImageStudioWorkspace,
  },
  {
    href: "/organization",
    label: "机构中心",
    group: "资产",
    icon: Building2,
    component: OrganizationWorkspace,
  },
  {
    href: "/image-library",
    label: "图片库",
    group: "资产",
    icon: Images,
    component: ImageLibraryWorkspace,
  },
  {
    href: "/history",
    label: "创作记录",
    group: "资产",
    icon: History,
    component: HistoryWorkspace,
  },
  {
    href: "/settings",
    label: "模型配置",
    group: "系统",
    icon: SlidersHorizontal,
    component: SettingsWorkspace,
  },
  {
    href: "/profile",
    label: "个人中心",
    icon: UserRound,
    component: ProfileWorkspace,
  },
] as const;

const NAV_GROUP_ORDER: readonly WorkspaceNavGroupLabel[] = ["总览", "创作", "资产", "系统"];

export const WORKSPACE_NAV_GROUPS = NAV_GROUP_ORDER.map((label) => ({
  label,
  items: WORKSPACE_ROUTES.filter((route) => route.group === label),
}));

export function isWorkspaceRouteActive(
  pathname: string,
  route: Pick<WorkspaceRouteConfig, "href" | "matchExact">,
): boolean {
  const normalized = normalizeRoutePathname(pathname);
  if (route.matchExact || route.href === DEFAULT_WORKSPACE_PATH) {
    return normalized === route.href;
  }
  return normalized === route.href || normalized.startsWith(`${route.href}/`);
}

export function resolveWorkspaceRoute(pathname: string): WorkspaceRouteConfig | undefined {
  return WORKSPACE_ROUTES.find((route) => isWorkspaceRouteActive(pathname, route));
}
