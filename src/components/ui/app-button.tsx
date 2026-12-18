"use client";

import type { ButtonProps } from "antd";
import { Button } from "antd";
import type { CSSProperties } from "react";

export type AppButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "destructive";

export interface AppButtonProps extends Omit<ButtonProps, "variant"> {
  variant?: AppButtonVariant;
}

const variantStyles: Record<AppButtonVariant, CSSProperties> = {
  primary: {
    backgroundColor: "var(--of-primary)",
    borderColor: "var(--of-primary)",
    color: "var(--of-on-primary)",
    fontWeight: 500,
  },
  secondary: {
    backgroundColor: "var(--of-surface-card)",
    borderColor: "var(--of-border)",
    color: "var(--of-on-surface)",
    fontWeight: 500,
  },
  ghost: {
    backgroundColor: "transparent",
    borderColor: "transparent",
    color: "var(--of-on-surface-secondary)",
    fontWeight: 500,
  },
  destructive: {
    backgroundColor: "var(--of-error-bg)",
    borderColor: "transparent",
    color: "var(--of-error-fg)",
    fontWeight: 500,
  },
};

export function AppButton({
  variant = "primary",
  style,
  ...rest
}: AppButtonProps) {
  const antType: ButtonProps["type"] =
    variant === "primary"
      ? "primary"
      : variant === "ghost"
        ? "text"
        : "default";

  return (
    <Button
      type={antType}
      style={{
        ...variantStyles[variant],
        ...style,
      }}
      {...rest}
    />
  );
}
