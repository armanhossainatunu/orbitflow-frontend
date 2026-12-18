import type { ReactNode } from "react";
import { PageHeader } from "@/components/ui";
import { orbitflowSpacing, orbitflowTypography } from "@/theme/tokens";
import { SettingsTabs } from "./settings-tabs.client";

export interface SettingsShellProps {
  children: ReactNode;
}

export function SettingsShell({ children }: SettingsShellProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: orbitflowSpacing.gutterLg,
      }}
    >
      <PageHeader
        breadcrumb={
          <span
            style={{
              fontSize: orbitflowTypography.scale.labelSm.fontSize,
              color: "var(--of-on-surface-muted)",
            }}
          >
            Settings / Organization
          </span>
        }
        title="Organization Settings"
        subtitle="Manage organization details, team roles, billing, and audit history."
      />

      <SettingsTabs />

      <div>{children}</div>
    </div>
  );
}
