import type { CSSProperties, ReactNode } from "react";
import { orbitflowRadius, orbitflowSpacing } from "@/theme/tokens";

export interface AppCardProps {
  children: ReactNode;
  highlighted?: boolean;
  padding?: "md" | "lg" | "xl";
  style?: CSSProperties;
  className?: string;
}

const paddingMap = {
  md: orbitflowSpacing.gutterMd,
  lg: orbitflowSpacing.gutterLg,
  xl: orbitflowSpacing.gutterXl,
} as const;

export function AppCard({
  children,
  highlighted = false,
  padding = "lg",
  style,
  className,
}: AppCardProps) {
  return (
    <article
      className={className}
      style={{
        backgroundColor: "var(--of-surface-card)",
        border: highlighted
          ? "2px solid var(--of-primary)"
          : "1px solid var(--of-border)",
        borderRadius: orbitflowRadius.md,
        padding: paddingMap[padding],
        ...style,
      }}
    >
      {children}
    </article>
  );
}
