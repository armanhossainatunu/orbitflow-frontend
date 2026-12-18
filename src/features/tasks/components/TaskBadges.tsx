"use client";

import { CalendarOutlined } from "@ant-design/icons";
import { Avatar, Tooltip } from "antd";
import {
  orbitflowColors,
  orbitflowRadius,
  orbitflowTypography,
} from "@/theme/tokens";
import {
  TASK_PRIORITY_CONFIG,
  TASK_STATUS_COLUMNS,
  type TaskPriority,
  type TaskStatus,
  type TaskUserSummary,
} from "../types/tasks.types";

const colors = orbitflowColors.light;

export function getUserInitials(name?: string | null): string {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
}

export function isTaskOverdue(
  dueDate?: string | null,
  status?: TaskStatus,
): boolean {
  if (!dueDate || status === "DONE") return false;
  const due = new Date(dueDate);
  if (Number.isNaN(due.getTime())) return false;
  return due.getTime() < Date.now();
}

export function formatShortDate(dateValue?: string | null): string {
  if (!dateValue) return "—";
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
  });
}

export function TaskPriorityBadge({ priority }: { priority: TaskPriority }) {
  const config = TASK_PRIORITY_CONFIG[priority];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "2px 8px",
        borderRadius: orbitflowRadius.sm,
        backgroundColor: config.bg,
        color: config.text,
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: "0.02em",
        lineHeight: "16px",
      }}
    >
      {config.label}
    </span>
  );
}

export function TaskStatusBadge({ status }: { status: TaskStatus }) {
  const column =
    TASK_STATUS_COLUMNS.find((col) => col.status === status) ??
    TASK_STATUS_COLUMNS[0];

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "2px 10px",
        borderRadius: orbitflowRadius.full,
        backgroundColor: column.badgeBg,
        color: column.badgeText,
        fontSize: orbitflowTypography.scale.labelSm.fontSize,
        fontWeight: 500,
        lineHeight: "18px",
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: orbitflowRadius.full,
          backgroundColor: column.dotColor,
          display: "inline-block",
        }}
      />
      {column.label}
    </span>
  );
}

export function AssigneeAvatar({
  user,
  size = 24,
}: {
  user?: TaskUserSummary | null;
  size?: number;
}) {
  if (!user) {
    return (
      <Tooltip title="Unassigned">
        <Avatar
          size={size}
          style={{
            backgroundColor: colors.borderSubtle,
            color: colors.onSurfaceMuted,
            fontSize: Math.max(10, Math.floor(size * 0.44)),
            fontWeight: 600,
          }}
        >
          —
        </Avatar>
      </Tooltip>
    );
  }

  return (
    <Tooltip title={`${user.name} (${user.email})`}>
      <Avatar
        size={size}
        src={user.avatar ?? undefined}
        style={{
          backgroundColor: colors.internalContainer,
          color: colors.onInternalContainer,
          fontSize: Math.max(10, Math.floor(size * 0.44)),
          fontWeight: 600,
        }}
      >
        {getUserInitials(user.name)}
      </Avatar>
    </Tooltip>
  );
}

export function DueDateBadge({
  dueDate,
  status,
  showIcon = false,
}: {
  dueDate?: string | null;
  status?: TaskStatus;
  showIcon?: boolean;
}) {
  if (!dueDate) return null;

  const overdue = isTaskOverdue(dueDate, status);

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: overdue ? "1px 6px" : "0",
        borderRadius: orbitflowRadius.sm,
        backgroundColor: overdue ? colors.errorContainer : "transparent",
        color: overdue ? colors.onErrorContainer : colors.onSurfaceMuted,
        fontSize: 12,
        fontWeight: overdue ? 600 : 400,
        lineHeight: "18px",
      }}
    >
      {showIcon && <CalendarOutlined style={{ fontSize: 11 }} />}
      {overdue ? "Overdue" : formatShortDate(dueDate)}
    </span>
  );
}
