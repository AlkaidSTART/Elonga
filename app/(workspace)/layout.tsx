import { preload } from "react-dom";
import { AppShell } from "@/components/AppShell";
import { WorkspaceBootDismiss } from "@/components/auth/WorkspaceBootDismiss";
import { WorkspaceBootOverlay } from "@/components/auth/WorkspaceBootOverlay";

export default function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  preload("/elonga-logo.webp", {
    as: "image",
    type: "image/webp",
    fetchPriority: "high",
  });

  return (
    <>
      <WorkspaceBootOverlay />
      <WorkspaceBootDismiss />
      <AppShell>{children}</AppShell>
    </>
  );
}
