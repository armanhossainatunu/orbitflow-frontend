import type { ReactNode } from "react";
import { orbitflowRadius, orbitflowSpacing, orbitflowTypography } from "@/theme/tokens";
import { AppCard } from "./app-card";

export interface KpiCardProps {
  label: string;
  value: string | number;
  trend?: string;
  trendTone?: "positive" | "warning" | "error" | "neutral";
  icon?: ReactNode;
}

const trendColors = {
  positive: {
    background: "var(--of-client-bg)",
    color: "var(--of-client-fg)",
  },
  warning: {
    background: "var(--of-warning-bg)",
    color: "var(--of-warning-fg)",
  },
  error: {
    background: "var(--of-error-bg)",
    color: "var(--of-error-fg)",
  },
  neutral: {
    background: "var(--of-internal-bg)",
    color: "var(--of-internal-fg)",
  },
} as const;

export function KpiCard({
  label,
  value,
  trend,
  trendTone = "positive",
  icon,
}: KpiCardProps) {
  return (
    <AppCard padding="lg">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: orbitflowSpacing.gutterSm,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: orbitflowSpacing.gutterSm,
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: orbitflowSpacing.gutterXs,
              fontSize: orbitflowTypography.scale.labelSm.fontSize,
              fontWeight: orbitflowTypography.scale.labelSm.fontWeight,
              lineHeight: orbitflowTypography.scale.labelSm.lineHeight,
              color: "var(--of-on-surface-muted)",
            }}
          >
            {icon}
            {label}
          </span>
          {trend ? (
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "2px 8px",
                borderRadius: orbitflowRadius.sm,
                fontSize: orbitflowTypography.scale.labelSm.fontSize,
                fontWeight: orbitflowTypography.scale.labelSm.fontWeight,
                lineHeight: orbitflowTypography.scale.labelSm.lineHeight,
                fontVariantNumeric: "tabular-nums",
                ...trendColors[trendTone],
              }}
            >
              {trend}
            </span>
          ) : null}
        </div>
        <div
          style={{
            fontSize: orbitflowTypography.scale.kpiLg.fontSize,
            fontWeight: orbitflowTypography.scale.kpiLg.fontWeight,
            lineHeight: orbitflowTypography.scale.kpiLg.lineHeight,
            letterSpacing: orbitflowTypography.scale.kpiLg.letterSpacing,
            fontVariantNumeric: "tabular-nums",
            color: "var(--of-on-surface)",
          }}
        >
          {value}
        </div>
      </div>
    </AppCard>
  );
}
