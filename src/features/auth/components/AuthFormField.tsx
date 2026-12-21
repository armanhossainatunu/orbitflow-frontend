"use client";

import { Typography } from "antd";
import type { ReactNode } from "react";
import { FieldError } from "./FieldError";

const { Text } = Typography;

interface AuthFormFieldProps {
  label: string;
  htmlFor?: string;
  errors?: readonly unknown[];
  extra?: ReactNode;
  children: ReactNode;
}

export function AuthFormField({
  label,
  htmlFor,
  errors = [],
  extra,
  children,
}: AuthFormFieldProps) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        style={{
          display: "block",
          marginBottom: 6,
          fontSize: 14,
          fontWeight: 500,
          lineHeight: "20px",
          color: "var(--of-on-surface)",
        }}
      >
        <Text
          style={{
            fontSize: 14,
            fontWeight: 500,
            color: "var(--of-on-surface)",
          }}
        >
          {label}
        </Text>
      </label>
      {children}
      {extra}
      <FieldError errors={errors} />
    </div>
  );
}
