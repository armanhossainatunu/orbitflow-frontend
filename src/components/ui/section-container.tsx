import type { CSSProperties, ReactNode } from "react";
import { orbitflowSpacing } from "@/theme/tokens";

export interface SectionContainerProps {
  children: ReactNode;
  maxWidth?: number;
  style?: CSSProperties;
}

export function SectionContainer({
  children,
  maxWidth = 1152,
  style,
}: SectionContainerProps) {
  return (
    <div
      style={{
        width: "100%",
        maxWidth,
        marginInline: "auto",
        paddingInline: orbitflowSpacing.gutterXl,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
