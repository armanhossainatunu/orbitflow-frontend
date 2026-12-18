"use client";

import { Skeleton } from "antd";
import { orbitflowSpacing } from "@/theme/tokens";
import { AppCard } from "./app-card";

export interface LoadingSkeletonProps {
  variant?: "card" | "table" | "page";
  rows?: number;
}

export function LoadingSkeleton({
  variant = "card",
  rows = 4,
}: LoadingSkeletonProps) {
  if (variant === "page") {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: orbitflowSpacing.gutterLg,
        }}
      >
        <Skeleton active title={{ width: "30%" }} paragraph={{ rows: 1 }} />
        <AppCard padding="lg">
          <Skeleton active paragraph={{ rows }} />
        </AppCard>
      </div>
    );
  }

  if (variant === "table") {
    return (
      <AppCard padding="lg">
        <Skeleton active title={false} paragraph={{ rows }} />
      </AppCard>
    );
  }

  return (
    <AppCard padding="lg">
      <Skeleton active paragraph={{ rows: 3 }} />
    </AppCard>
  );
}
