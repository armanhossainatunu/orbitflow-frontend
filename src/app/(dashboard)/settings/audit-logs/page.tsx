import type { Metadata } from "next";
import { AppCard, EmptyState } from "@/components/ui";

export const metadata: Metadata = {
  title: "Audit Logs | OrbitFlow",
  description: "Review organization security and activity audit logs.",
};

export default function SettingsAuditLogsPage() {
  return (
    <AppCard padding="xl">
      <EmptyState
        title="Organization Audit Logs"
        description="Track role changes, member invitations, and workspace activity across your organization."
      />
    </AppCard>
  );
}
