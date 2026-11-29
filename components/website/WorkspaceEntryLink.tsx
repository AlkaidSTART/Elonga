"use client";

import type { MouseEvent, ReactNode } from "react";
import Link from "next/link";
import {
  DEFAULT_WORKSPACE_PATH,
  performWorkspaceEntryNavigation,
} from "@/lib/auth/client-navigation";

interface WorkspaceEntryLinkProps {
  children: ReactNode;
  className?: string;
}

/**
 * Boundary link from the public website into the authenticated workspace.
 * Disables prefetch and uses a full-page navigation on normal clicks so proxy.ts
 * always runs a fresh server-side JWT check (preserving valid sessions and
 * redirecting unauthenticated visitors to /login).
 */
export function WorkspaceEntryLink({ children, className }: WorkspaceEntryLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    performWorkspaceEntryNavigation(DEFAULT_WORKSPACE_PATH);
  };

  return (
    <Link
      href={DEFAULT_WORKSPACE_PATH}
      prefetch={false}
      onClick={handleClick}
      className={className}
    >
      {children}
    </Link>
  );
}
