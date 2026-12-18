import type { CSSProperties } from "react";
import { orbitflowRadius, orbitflowTypography } from "@/theme/tokens";

export type OrbitflowStatus =
  | "INTERNAL"
  | "CLIENT"
  | "CLIENT_VISIBLE"
  | "ACTIVE"
  | "ARCHIVED"
  | "IN_REVIEW"
  | "APPROVED"
  | "CHANGES_REQUESTED"
  | "OVERDUE"
  | "LOW"
  | "MEDIUM"
  | "HIGH"
  | "URGENT";

interface BadgeStyle {
  background: string;
  color: string;
  border?: string;
}

const STATUS_STYLE_MAP: Record<OrbitflowStatus, BadgeStyle> = {
  INTERNAL: {
    background: "var(--of-internal-bg)",
    color: "var(--of-internal-fg)",
  },
  CLIENT: {
    background: "var(--of-client-alt-bg)",
    color: "var(--of-client-alt-fg)",
  },
  CLIENT_VISIBLE: {
    background: "var(--of-client-bg)",
    color: "var(--of-client-fg)",
  },
  ACTIVE: {
    background: "var(--of-client-bg)",
    color: "var(--of-client-fg)",
  },
  ARCHIVED: {
    background: "var(--of-surface)",
    color: "var(--of-on-surface-muted)",
    border: "1px solid var(--of-border)",
  },
  IN_REVIEW: {
    background: "var(--of-internal-bg)",
    color: "var(--of-internal-fg)",
  },
  APPROVED: {
    background: "var(--of-client-bg)",
    color: "var(--of-client-fg)",
  },
  CHANGES_REQUESTED: {
    background: "var(--of-warning-bg)",
    color: "var(--of-warning-fg)",
  },
  OVERDUE: {
    background: "var(--of-error-bg)",
    color: "var(--of-error-fg)",
  },
  LOW: {
    background: "var(--of-surface)",
    color: "var(--of-on-surface-muted)",
    border: "1px solid var(--of-border)",
  },
  MEDIUM: {
    background: "var(--of-internal-bg)",
    color: "var(--of-internal-fg)",
  },
  HIGH: {
    background: "var(--of-warning-bg)",
    color: "var(--of-warning-fg)",
  },
  URGENT: {
    background: "var(--of-error-bg)",
    color: "var(--of-error-fg)",
  },
};

export interface StatusBadgeProps {
  status: OrbitflowStatus;
  label?: string;
  style?: CSSProperties;
}

export function StatusBadge({ status, label, style }: StatusBadgeProps) {
  const tokens = STATUS_STYLE_MAP[status];

  return (
    <span
      role="status"
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "2px 8px",
        borderRadius: orbitflowRadius.sm,
        backgroundColor: tokens.background,
        color: tokens.color,
        border: tokens.border ?? "1px solid transparent",
        fontSize: orbitflowTypography.scale.labelSm.fontSize,
        fontWeight: orbitflowTypography.scale.labelSm.fontWeight,
        lineHeight: orbitflowTypography.scale.labelSm.lineHeight,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {label ?? status}
    </span>
  );
}
