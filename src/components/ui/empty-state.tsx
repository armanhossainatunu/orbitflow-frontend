import type { ReactNode } from "react";
import { orbitflowRadius, orbitflowSpacing, orbitflowTypography } from "@/theme/tokens";
import { AppCard } from "./app-card";

export interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <AppCard padding="xl">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: orbitflowSpacing.gutterMd,
        }}
      >
        {icon ? (
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: orbitflowRadius.md,
              backgroundColor: "var(--of-surface)",
              border: "1px solid var(--of-border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--of-on-surface-secondary)",
              fontSize: 18,
            }}
          >
            {icon}
          </div>
        ) : null}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: orbitflowSpacing.gutterXs,
            maxWidth: 420,
          }}
        >
          <h3
            style={{
              fontSize: orbitflowTypography.scale.titleMd.fontSize,
              fontWeight: orbitflowTypography.scale.titleMd.fontWeight,
              lineHeight: orbitflowTypography.scale.titleMd.lineHeight,
              letterSpacing: orbitflowTypography.scale.titleMd.letterSpacing,
              color: "var(--of-on-surface)",
            }}
          >
            {title}
          </h3>
          <p
            style={{
              fontSize: orbitflowTypography.scale.bodyMd.fontSize,
              lineHeight: orbitflowTypography.scale.bodyMd.lineHeight,
              color: "var(--of-on-surface-muted)",
            }}
          >
            {description}
          </p>
        </div>
        {action ? <div>{action}</div> : null}
      </div>
    </AppCard>
  );
}
