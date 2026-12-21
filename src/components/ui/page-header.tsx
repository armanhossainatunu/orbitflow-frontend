import type { ReactNode } from "react";
import { orbitflowSpacing, orbitflowTypography } from "@/theme/tokens";

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumb?: ReactNode;
  actions?: ReactNode;
}

export function PageHeader({
  title,
  subtitle,
  breadcrumb,
  actions,
}: PageHeaderProps) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "flex-end",
        justifyContent: "space-between",
        gap: orbitflowSpacing.gutterMd,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: orbitflowSpacing.gutterXs,
        }}
      >
        {breadcrumb ? <div>{breadcrumb}</div> : null}
        <h1
          style={{
            fontSize: orbitflowTypography.scale.headlineLg.fontSize,
            fontWeight: orbitflowTypography.scale.headlineLg.fontWeight,
            lineHeight: orbitflowTypography.scale.headlineLg.lineHeight,
            letterSpacing: orbitflowTypography.scale.headlineLg.letterSpacing,
            color: "var(--of-on-surface)",
          }}
        >
          {title}
        </h1>
        {subtitle ? (
          <p
            style={{
              fontSize: orbitflowTypography.scale.bodyMd.fontSize,
              lineHeight: orbitflowTypography.scale.bodyMd.lineHeight,
              color: "var(--of-on-surface-secondary)",
            }}
          >
            {subtitle}
          </p>
        ) : null}
      </div>
      {actions ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: orbitflowSpacing.gutterSm,
          }}
        >
          {actions}
        </div>
      ) : null}
    </div>
  );
}
