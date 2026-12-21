"use client";

import { LeftOutlined, ReloadOutlined, RightOutlined } from "@ant-design/icons";
import { Alert, Button, Select, Skeleton, Tooltip } from "antd";
import type { CSSProperties, ReactNode } from "react";
import { useState } from "react";
import { EmptyState, KpiCard, PageHeader } from "@/components/ui";
import { parseApiError } from "@/lib/api/client";
import { orbitflowRadius, orbitflowSpacing } from "@/theme/tokens";
import { useTeamCapacity } from "../hooks/use-time-entries";
import type { CapacityMemberRow } from "../types/time-entries.types";
import {
  addDays,
  browserTzOffsetMinutes,
  formatDayLabel,
  formatDuration,
  mondayOf,
  toHours,
} from "../utils/time-format";

// Layout follows the "Client Retainer Usage" table on the Command Dashboard in
// OrbitFlow.fig: card header, 12px muted column heads, 14px rows split by
// #F1F5F9 lines, a 6px usage bar and a semantic status badge per row.

type Tone = "neutral" | "internal" | "client" | "warning" | "error";

const TONES: Record<Tone, { bg: string; fg: string; border?: string }> = {
  neutral: {
    bg: "var(--of-surface)",
    fg: "var(--of-on-surface-muted)",
    border: "1px solid var(--of-border)",
  },
  internal: { bg: "var(--of-internal-bg)", fg: "var(--of-internal-fg)" },
  client: { bg: "var(--of-client-bg)", fg: "var(--of-client-fg)" },
  warning: { bg: "var(--of-warning-bg)", fg: "var(--of-warning-fg)" },
  error: { bg: "var(--of-error-bg)", fg: "var(--of-error-fg)" },
};

// Share of capacity -> tone. Used for day cells (per day) and rows (per week).
const LEVELS: { max: number; tone: Tone; label: string; status: string }[] = [
  { max: 0, tone: "neutral", label: "No time", status: "No Time" },
  { max: 0.5, tone: "internal", label: "Under 50%", status: "Under Used" },
  { max: 0.9, tone: "client", label: "50–90%", status: "On Track" },
  { max: 1.1, tone: "warning", label: "90–110%", status: "Near Cap" },
  {
    max: Number.POSITIVE_INFINITY,
    tone: "error",
    label: "Over 110%",
    status: "Over Cap",
  },
];

function levelFor(ratio: number) {
  if (ratio <= 0) return LEVELS[0];
  return LEVELS.find((level, i) => i > 0 && ratio <= level.max) ?? LEVELS[4];
}

const BAR_COLOR: Record<Tone, string> = {
  neutral: "var(--of-border)",
  internal: "var(--of-primary)",
  client: "var(--of-primary)",
  warning: "var(--of-warning-fg)",
  error: "var(--of-error-fg)",
};

const HOUR_OPTIONS = [4, 6, 7, 8].map((h) => ({
  value: h,
  label: `${h}h / day`,
}));

const text12: CSSProperties = {
  fontSize: 12,
  fontWeight: 500,
  lineHeight: "16px",
};

const headCell = (
  align: "left" | "center" | "right",
  edge?: "first" | "last",
  muted = false,
): CSSProperties => ({
  ...text12,
  textAlign: align,
  color: "var(--of-on-surface-muted)",
  opacity: muted ? 0.7 : 1,
  padding: `8px ${edge ? 24 : 8}px`,
  whiteSpace: "nowrap",
  borderBottom: "1px solid var(--of-border-subtle)",
});

const bodyCell = (
  align: "left" | "center" | "right",
  edge?: "first" | "last",
  top = true,
): CSSProperties => ({
  textAlign: align,
  padding: `16px ${edge ? 24 : 8}px`,
  verticalAlign: "middle",
  borderTop: top ? "1px solid var(--of-border-subtle)" : "none",
});

const actionStyle: CSSProperties = { height: 36 };

function Badge({ tone, children }: { tone: Tone; children: ReactNode }) {
  const t = TONES[tone];
  return (
    <span
      style={{
        ...text12,
        display: "inline-flex",
        alignItems: "center",
        padding: "2px 8px",
        borderRadius: orbitflowRadius.sm,
        whiteSpace: "nowrap",
        backgroundColor: t.bg,
        color: t.fg,
        border: t.border,
      }}
    >
      {children}
    </span>
  );
}

// "34 / 40 hrs   85%" over a 6px track, as in the retainer column.
function UsageBar({
  usedSeconds,
  capacitySeconds,
}: {
  usedSeconds: number;
  capacitySeconds: number;
}) {
  const ratio = capacitySeconds > 0 ? usedSeconds / capacitySeconds : 0;
  const level = levelFor(ratio);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 4,
        minWidth: 150,
      }}
    >
      <div
        style={{
          ...text12,
          display: "flex",
          justifyContent: "space-between",
          gap: 8,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        <span style={{ color: "var(--of-on-surface-secondary)" }}>
          {toHours(usedSeconds)} / {toHours(capacitySeconds)} hrs
        </span>
        <span style={{ color: "var(--of-on-surface-muted)" }}>
          {Math.round(ratio * 100)}%
        </span>
      </div>
      <div
        style={{
          height: 6,
          borderRadius: orbitflowRadius.full,
          backgroundColor: "var(--of-border)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${Math.min(ratio, 1) * 100}%`,
            height: "100%",
            borderRadius: orbitflowRadius.full,
            backgroundColor: BAR_COLOR[level.tone],
          }}
        />
      </div>
    </div>
  );
}

function DayCell({
  seconds,
  capacityPerDaySeconds,
  tooltip,
}: {
  seconds: number;
  capacityPerDaySeconds: number;
  tooltip: string;
}) {
  if (seconds <= 0) {
    return (
      <span style={{ ...text12, color: "var(--of-border)" }}>
        <span aria-hidden>—</span>
        <span style={{ position: "absolute", left: -9999 }}>No time</span>
      </span>
    );
  }
  const level = levelFor(seconds / capacityPerDaySeconds);
  const t = TONES[level.tone];
  return (
    <Tooltip title={tooltip}>
      <span
        style={{
          ...text12,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          minWidth: 48,
          height: 28,
          padding: "0 8px",
          borderRadius: orbitflowRadius.sm,
          backgroundColor: t.bg,
          color: t.fg,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {toHours(seconds)}h
      </span>
    </Tooltip>
  );
}

/** Weekly Team Capacity Heatmap: hours logged per person per day against daily capacity. */
export function TeamCapacityHeatmap() {
  const [weekStart, setWeekStart] = useState(() => mondayOf(new Date()));
  const [hoursPerDay, setHoursPerDay] = useState(8);
  const thisWeek = mondayOf(new Date());

  const capacity = useTeamCapacity({
    weekStart,
    capacityHoursPerDay: hoursPerDay,
    tzOffsetMinutes: browserTzOffsetMinutes(),
  });

  const data = capacity.data;
  const capacityPerDaySeconds = hoursPerDay * 3600;
  const utilization =
    data && data.totals.capacitySeconds > 0
      ? Math.round(
          (data.totals.totalSeconds / data.totals.capacitySeconds) * 100,
        )
      : 0;
  const overloaded = (data?.members ?? []).filter(
    (m) => m.utilization > 110,
  ).length;
  const idle = (data?.members ?? []).filter((m) => m.totalSeconds === 0).length;
  const teamLevel = levelFor(utilization / 100);

  const rangeLabel = `${formatDayLabel(weekStart).day} – ${
    formatDayLabel(addDays(weekStart, 6)).day
  }`;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: orbitflowSpacing.gutterLg,
      }}
    >
      <PageHeader
        title="Team Capacity"
        subtitle="Weekly hours logged by each team member, compared with their capacity."
        actions={
          // Wraps onto a second line on narrow screens instead of overflowing.
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: orbitflowSpacing.gutterSm,
            }}
          >
            <Select
              aria-label="Capacity per day"
              value={hoursPerDay}
              options={HOUR_OPTIONS}
              onChange={setHoursPerDay}
              style={{ ...actionStyle, width: 120 }}
            />
            <Button
              icon={<LeftOutlined />}
              aria-label="Previous week"
              onClick={() => setWeekStart((w) => addDays(w, -7))}
              style={{ ...actionStyle, width: 36 }}
            />
            <Button
              onClick={() => setWeekStart(thisWeek)}
              disabled={weekStart === thisWeek}
              style={actionStyle}
            >
              This week
            </Button>
            <Button
              icon={<RightOutlined />}
              aria-label="Next week"
              onClick={() => setWeekStart((w) => addDays(w, 7))}
              disabled={weekStart >= thisWeek}
              style={{ ...actionStyle, width: 36 }}
            />
            <Tooltip title="Refresh">
              <Button
                icon={<ReloadOutlined />}
                aria-label="Refresh"
                onClick={() => void capacity.refetch()}
                loading={capacity.isFetching}
                style={{ ...actionStyle, width: 36 }}
              />
            </Tooltip>
          </div>
        }
      />

      {capacity.isError ? (
        <Alert
          type="error"
          showIcon
          title="Could not load team capacity"
          description={parseApiError(capacity.error).message}
        />
      ) : null}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: orbitflowSpacing.gutterMd,
        }}
      >
        <KpiCard
          label="Team Hours"
          value={data ? `${toHours(data.totals.totalSeconds)}h` : "–"}
          trend={
            data ? `of ${toHours(data.totals.capacitySeconds)}h` : undefined
          }
          trendTone="neutral"
        />
        <KpiCard
          label="Utilization"
          value={data ? `${utilization}%` : "–"}
          trend={data ? teamLevel.status : undefined}
          trendTone={
            teamLevel.tone === "error"
              ? "error"
              : teamLevel.tone === "client"
                ? "positive"
                : "warning"
          }
        />
        <KpiCard
          label="Over Capacity"
          value={data ? overloaded : "–"}
          trend={data ? (overloaded > 0 ? "Attention" : "On Track") : undefined}
          trendTone={overloaded > 0 ? "error" : "positive"}
        />
        <KpiCard
          label="No Time Logged"
          value={data ? idle : "–"}
          trend={data ? (idle > 0 ? "Follow Up" : "On Track") : undefined}
          trendTone={idle > 0 ? "warning" : "positive"}
        />
      </div>

      <article
        style={{
          backgroundColor: "var(--of-surface-card)",
          border: "1px solid var(--of-border)",
          borderRadius: orbitflowRadius.md,
          overflow: "hidden",
        }}
      >
        <header
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 8,
            padding: "16px 24px",
            borderBottom: "1px solid var(--of-border)",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: 16,
              fontWeight: 600,
              lineHeight: "24px",
              letterSpacing: "-0.16px",
              color: "var(--of-on-surface)",
            }}
          >
            Weekly Team Capacity
          </h2>
          <span style={{ ...text12, color: "var(--of-on-surface-muted)" }}>
            {rangeLabel} · {hoursPerDay}h × 5 days
          </span>
        </header>

        {capacity.isLoading ? (
          <div style={{ padding: 24 }}>
            <Skeleton active paragraph={{ rows: 6 }} />
          </div>
        ) : !data || data.members.length === 0 ? (
          <div style={{ padding: 24 }}>
            <EmptyState
              title="No team members yet"
              description="Invite internal members to see their weekly capacity here."
            />
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                minWidth: 880,
                borderCollapse: "collapse",
              }}
            >
              <caption style={{ position: "absolute", left: -9999 }}>
                Hours logged per team member per day, {rangeLabel}
              </caption>
              <thead>
                <tr>
                  <th scope="col" style={headCell("left", "first")}>
                    Team Member
                  </th>
                  {data.days.map((day, i) => {
                    const label = formatDayLabel(day);
                    return (
                      <th
                        key={day}
                        scope="col"
                        style={headCell("center", undefined, i >= 5)}
                      >
                        {label.weekday} {label.day.replace(/^\w+ /, "")}
                      </th>
                    );
                  })}
                  <th scope="col" style={headCell("left")}>
                    Weekly Load
                  </th>
                  <th scope="col" style={headCell("right", "last")}>
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.members.map((member, index) => (
                  <MemberRow
                    key={member.userId}
                    member={member}
                    days={data.days}
                    capacityPerDaySeconds={capacityPerDaySeconds}
                    first={index === 0}
                  />
                ))}
                <tr style={{ backgroundColor: "var(--of-surface)" }}>
                  <th
                    scope="row"
                    style={{
                      ...bodyCell("left", "first"),
                      fontSize: 14,
                      fontWeight: 600,
                      lineHeight: "20px",
                      color: "var(--of-on-surface)",
                    }}
                  >
                    Team Total
                  </th>
                  {data.totals.dailySeconds.map((seconds, i) => (
                    <td
                      key={data.days[i]}
                      style={{
                        ...bodyCell("center"),
                        ...text12,
                        color:
                          seconds > 0
                            ? "var(--of-on-surface-secondary)"
                            : "var(--of-border)",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {seconds > 0 ? `${toHours(seconds)}h` : "—"}
                    </td>
                  ))}
                  <td style={bodyCell("left")}>
                    <UsageBar
                      usedSeconds={data.totals.totalSeconds}
                      capacitySeconds={data.totals.capacitySeconds}
                    />
                  </td>
                  <td style={bodyCell("right", "last")}>
                    <Badge tone={teamLevel.tone}>{teamLevel.status}</Badge>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        <footer
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 8,
            padding: "12px 24px",
            borderTop: "1px solid var(--of-border-subtle)",
          }}
        >
          <span style={{ ...text12, color: "var(--of-on-surface-muted)" }}>
            Daily load:
          </span>
          {LEVELS.map((level) => (
            <Badge key={level.label} tone={level.tone}>
              {level.label}
            </Badge>
          ))}
        </footer>
      </article>
    </div>
  );
}

function MemberRow({
  member,
  days,
  capacityPerDaySeconds,
  first,
}: {
  member: CapacityMemberRow;
  days: string[];
  capacityPerDaySeconds: number;
  first: boolean;
}) {
  const level = levelFor(member.utilization / 100);
  return (
    <tr>
      <th
        scope="row"
        title={member.email}
        style={{
          ...bodyCell("left", "first", !first),
          fontSize: 14,
          fontWeight: 500,
          lineHeight: "20px",
          color: "var(--of-on-surface)",
          maxWidth: 220,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {member.name}
      </th>
      {member.dailySeconds.map((seconds, i) => {
        const label = formatDayLabel(days[i]);
        return (
          <td key={days[i]} style={bodyCell("center", undefined, !first)}>
            <DayCell
              seconds={seconds}
              capacityPerDaySeconds={capacityPerDaySeconds}
              tooltip={`${member.name} · ${label.weekday} ${label.day}: ${formatDuration(seconds)}`}
            />
          </td>
        );
      })}
      <td style={bodyCell("left", undefined, !first)}>
        <UsageBar
          usedSeconds={member.totalSeconds}
          capacitySeconds={member.capacitySeconds}
        />
      </td>
      <td style={bodyCell("right", "last", !first)}>
        <Badge tone={level.tone}>{level.status}</Badge>
      </td>
    </tr>
  );
}
