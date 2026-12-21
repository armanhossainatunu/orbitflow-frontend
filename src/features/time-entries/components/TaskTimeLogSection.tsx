"use client";

import {
  ClockCircleOutlined,
  DeleteOutlined,
  EditOutlined,
  InfoCircleOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import {
  Button,
  Checkbox,
  Input,
  InputNumber,
  Popconfirm,
  Skeleton,
} from "antd";
import type { CSSProperties } from "react";
import { useEffect, useId, useState } from "react";
import { useMe } from "@/features/auth/hooks/use-auth";
import { orbitflowRadius, orbitflowTypography } from "@/theme/tokens";
import {
  useCreateTimeEntry,
  useCurrentTimer,
  useDeleteTimeEntry,
  useStartTimer,
  useStopTimer,
  useTaskTimeSummary,
  useTimeEntries,
} from "../hooks/use-time-entries";
import type { TimeEntry } from "../types/time-entries.types";
import {
  formatDuration,
  formatEntryTime,
  localInputToIso,
  toLocalInputValue,
} from "../utils/time-format";

// Sizes and colours follow the Task Details screen in OrbitFlow.fig:
// Sub-tasks and Attachments sections, the Time Summary row and the privacy banner.
const labelSm = orbitflowTypography.scale.labelSm;

const cardStyle: CSSProperties = {
  backgroundColor: "var(--of-surface-card)",
  border: "1px solid var(--of-border)",
  borderRadius: orbitflowRadius.md,
  padding: 24,
  display: "flex",
  flexDirection: "column",
  gap: 16,
};

const headingStyle: CSSProperties = {
  margin: 0,
  fontSize: 16,
  fontWeight: 600,
  lineHeight: "24px",
  letterSpacing: "-0.16px",
  color: "var(--of-on-surface)",
};

const labelStyle: CSSProperties = {
  fontSize: labelSm.fontSize,
  fontWeight: labelSm.fontWeight,
  lineHeight: labelSm.lineHeight,
  color: "var(--of-on-surface-muted)",
};

const ellipsis: CSSProperties = {
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
};

// "Input - Add sub-task": 36px tall, #F8FAFC fill, #E2E8F0 border, radius 6.
const inlineInputStyle: CSSProperties = {
  height: 36,
  backgroundColor: "var(--of-surface)",
  borderColor: "var(--of-border)",
  borderRadius: orbitflowRadius.sm,
  fontSize: 14,
};

// "Upload file" button and visibility select: 32px tall, 12px medium text.
const smallControlStyle: CSSProperties = {
  height: 32,
  borderRadius: orbitflowRadius.sm,
  fontSize: 12,
  fontWeight: 500,
};

// "Post Comment" button: 36px tall, 16px side padding, 14px medium text.
const actionButtonStyle: CSSProperties = {
  height: 36,
  paddingInline: 16,
  borderRadius: orbitflowRadius.sm,
  fontSize: 14,
  fontWeight: 500,
};

// "Compact Drag-and-Drop Upload Zone".
const dropZoneStyle: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 16,
  padding: 16,
  borderRadius: orbitflowRadius.md,
  // #F8FAFC at 60% in light mode; follows the theme surface in dark mode.
  backgroundColor: "color-mix(in srgb, var(--of-surface) 60%, transparent)",
  border: "1px dashed var(--of-border)",
};

const badgeTones = {
  internal: { bg: "var(--of-internal-bg)", fg: "var(--of-internal-fg)" },
  client: { bg: "var(--of-client-bg)", fg: "var(--of-client-fg)" },
  warning: { bg: "var(--of-warning-bg)", fg: "var(--of-warning-fg)" },
} as const;

function Badge({
  tone,
  children,
}: {
  tone: keyof typeof badgeTones;
  children: string;
}) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "2px 8px",
        borderRadius: orbitflowRadius.sm,
        fontSize: 12,
        fontWeight: 500,
        lineHeight: "16px",
        whiteSpace: "nowrap",
        backgroundColor: badgeTones[tone].bg,
        color: badgeTones[tone].fg,
      }}
    >
      {children}
    </span>
  );
}

interface TaskTimeLogSectionProps {
  taskId: string;
}

// Counts up every second while a timer is running.
function useTicker(entry: TimeEntry | null | undefined): number {
  const [now, setNow] = useState(() => Date.now());
  const running = Boolean(entry?.isRunning);
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [running]);
  if (!entry?.isRunning) return 0;
  return Math.max(
    0,
    Math.floor((now - new Date(entry.startedAt).getTime()) / 1000),
  );
}

/** Time Log section for the Task Detail Drawer: timer, manual log, entries and totals. */
export function TaskTimeLogSection({ taskId }: TaskTimeLogSectionProps) {
  const { data: me } = useMe();
  const currentTimer = useCurrentTimer();
  const summary = useTaskTimeSummary(taskId);
  const entries = useTimeEntries({ taskId, limit: 20 });

  const startTimer = useStartTimer();
  const stopTimer = useStopTimer();
  const createEntry = useCreateTimeEntry();
  const deleteEntry = useDeleteTimeEntry();

  const running = currentTimer.data ?? null;
  const runningHere = running?.taskId === taskId;
  const runningElsewhere = Boolean(running) && !runningHere;
  const liveSeconds = useTicker(running);

  const startInputId = useId();
  const minutesInputId = useId();
  const [note, setNote] = useState("");
  const [showManual, setShowManual] = useState(false);
  const [manualStart, setManualStart] = useState(() =>
    toLocalInputValue(new Date(Date.now() - 60 * 60 * 1000)),
  );
  const [manualMinutes, setManualMinutes] = useState<number | null>(60);
  const [manualNote, setManualNote] = useState("");
  const [manualBillable, setManualBillable] = useState(true);

  const handleStart = () =>
    startTimer.mutate(
      { taskId, description: note.trim() || undefined },
      { onSuccess: () => setNote("") },
    );

  const handleStop = () => stopTimer.mutate({});

  const openManual = () => {
    setManualStart(toLocalInputValue(new Date(Date.now() - 60 * 60 * 1000)));
    setShowManual(true);
  };

  const handleManualSubmit = () => {
    if (!manualStart || !manualMinutes) return;
    createEntry.mutate(
      {
        taskId,
        startedAt: localInputToIso(manualStart),
        durationMinutes: manualMinutes,
        description: manualNote.trim() || undefined,
        isBillable: manualBillable,
      },
      {
        onSuccess: () => {
          setManualNote("");
          setShowManual(false);
        },
      },
    );
  };

  const totalSeconds =
    (summary.data?.totalSeconds ?? 0) -
    (runningHere ? (running?.elapsedSeconds ?? 0) : 0) +
    (runningHere ? liveSeconds : 0);
  const billableSeconds = summary.data?.billableSeconds ?? 0;
  const list = entries.data?.data ?? [];

  return (
    <section aria-label="Time log" style={cardStyle}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8,
        }}
      >
        <h2 style={headingStyle}>Time Log</h2>
        <span
          style={{
            ...labelStyle,
            color: "var(--of-on-surface-secondary)",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {formatDuration(totalSeconds)} logged
          {summary.data && billableSeconds < summary.data.totalSeconds
            ? ` · ${formatDuration(billableSeconds)} billable`
            : ""}
        </span>
      </div>

      {runningElsewhere && running ? (
        <div
          role="status"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 16px",
            borderRadius: orbitflowRadius.sm,
            backgroundColor: "var(--of-internal-bg)",
            border:
              "1px solid color-mix(in srgb, var(--of-primary) 20%, transparent)",
            color: "var(--of-internal-fg)",
            fontSize: 12,
            fontWeight: 500,
            lineHeight: "16px",
          }}
        >
          <InfoCircleOutlined style={{ fontSize: 16 }} />
          <span style={{ flex: 1, minWidth: 0 }}>
            Your timer is running on “{running.task?.title ?? "another task"}”.
            Stop it before starting one here.
          </span>
          <Button
            size="small"
            onClick={handleStop}
            loading={stopTimer.isPending}
            style={{ ...smallControlStyle, height: 24 }}
          >
            Stop timer
          </Button>
        </div>
      ) : null}

      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {runningHere ? (
          <>
            <div
              aria-live="polite"
              style={{
                flex: 1,
                minWidth: 0,
                height: 36,
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "0 8px",
                borderRadius: orbitflowRadius.sm,
                backgroundColor: "var(--of-internal-bg)",
                border:
                  "1px solid color-mix(in srgb, var(--of-primary) 20%, transparent)",
                color: "var(--of-internal-fg)",
                fontSize: 14,
                lineHeight: "20px",
              }}
            >
              <ClockCircleOutlined style={{ fontSize: 18 }} />
              <span
                style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}
              >
                {formatDuration(liveSeconds, true)}
              </span>
              {running?.description ? (
                <span style={ellipsis}>{running.description}</span>
              ) : null}
            </div>
            <Button
              onClick={handleStop}
              loading={stopTimer.isPending}
              style={{ ...actionButtonStyle, color: "var(--of-error-fg)" }}
            >
              Stop timer
            </Button>
          </>
        ) : (
          <>
            <ClockCircleOutlined
              aria-hidden
              style={{ fontSize: 18, color: "var(--of-on-surface-muted)" }}
            />
            <Input
              aria-label="What are you working on?"
              placeholder="What are you working on?"
              value={note}
              maxLength={500}
              onChange={(e) => setNote(e.target.value)}
              onPressEnter={handleStart}
              disabled={runningElsewhere}
              style={inlineInputStyle}
            />
            <Button
              type="primary"
              onClick={handleStart}
              loading={startTimer.isPending}
              disabled={runningElsewhere || currentTimer.isLoading}
              style={actionButtonStyle}
            >
              Start timer
            </Button>
          </>
        )}
      </div>

      {showManual ? (
        <div
          style={{
            ...dropZoneStyle,
            flexDirection: "column",
            alignItems: "stretch",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            <label
              htmlFor={startInputId}
              style={{ display: "flex", flexDirection: "column", gap: 4 }}
            >
              <span style={labelStyle}>Started at</span>
              <Input
                id={startInputId}
                type="datetime-local"
                value={manualStart}
                max={toLocalInputValue(new Date())}
                onChange={(e) => setManualStart(e.target.value)}
                style={{ ...smallControlStyle, width: 210 }}
              />
            </label>
            <label
              htmlFor={minutesInputId}
              style={{ display: "flex", flexDirection: "column", gap: 4 }}
            >
              <span style={labelStyle}>Minutes</span>
              <InputNumber
                id={minutesInputId}
                min={1}
                max={1440}
                value={manualMinutes}
                onChange={(value) => setManualMinutes(value)}
                style={{ ...smallControlStyle, width: 110 }}
              />
            </label>
          </div>
          <Input
            aria-label="Note"
            placeholder="Note (optional)"
            value={manualNote}
            maxLength={500}
            onChange={(e) => setManualNote(e.target.value)}
            style={{ ...smallControlStyle, fontWeight: 400 }}
          />
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
            }}
          >
            <Checkbox
              checked={manualBillable}
              onChange={(e) => setManualBillable(e.target.checked)}
              style={{ fontSize: 14, color: "var(--of-on-surface)" }}
            >
              Billable
            </Checkbox>
            <div style={{ display: "flex", gap: 8 }}>
              <Button
                type="text"
                onClick={() => setShowManual(false)}
                style={smallControlStyle}
              >
                Cancel
              </Button>
              <Button
                type="primary"
                onClick={handleManualSubmit}
                loading={createEntry.isPending}
                disabled={!manualStart || !manualMinutes}
                style={smallControlStyle}
              >
                Save entry
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div style={dropZoneStyle}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontSize: 14,
              lineHeight: "20px",
              color: "var(--of-on-surface-secondary)",
            }}
          >
            <EditOutlined
              style={{ fontSize: 20, color: "var(--of-on-surface-muted)" }}
            />
            Forgot the timer? Add the time yourself.
          </span>
          <Button
            icon={<PlusOutlined />}
            onClick={openManual}
            style={smallControlStyle}
          >
            Log time manually
          </Button>
        </div>
      )}

      {entries.isLoading ? (
        <Skeleton active paragraph={{ rows: 2 }} title={false} />
      ) : list.length === 0 ? (
        <p
          style={{
            margin: 0,
            fontSize: 14,
            lineHeight: "20px",
            color: "var(--of-on-surface-muted)",
          }}
        >
          No time logged on this task yet.
        </p>
      ) : (
        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {list.map((entry, index) => (
            <li
              key={entry.id}
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 8,
                padding: "8px 0",
                borderTop:
                  index === 0 ? "none" : "1px solid var(--of-border-subtle)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  minWidth: 0,
                  // On narrow screens the badges drop below instead of hiding the text.
                  flex: "1 1 160px",
                }}
              >
                {entry.isManual ? (
                  <EditOutlined
                    aria-hidden
                    style={{ fontSize: 18, color: "var(--of-client-fg)" }}
                  />
                ) : (
                  <ClockCircleOutlined
                    aria-hidden
                    style={{ fontSize: 18, color: "var(--of-primary)" }}
                  />
                )}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    minWidth: 0,
                  }}
                >
                  <span
                    style={{
                      ...ellipsis,
                      fontSize: 14,
                      fontWeight: 500,
                      lineHeight: "20px",
                      color: "var(--of-on-surface)",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {formatDuration(
                      entry.isRunning && runningHere
                        ? liveSeconds
                        : entry.elapsedSeconds,
                    )}
                    {entry.description ? ` · ${entry.description}` : ""}
                  </span>
                  <span style={{ ...labelStyle, ...ellipsis }}>
                    {entry.user?.name ?? "Unknown"} ·{" "}
                    {formatEntryTime(entry.startedAt)}
                  </span>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  flexShrink: 0,
                  marginLeft: "auto",
                }}
              >
                {entry.isRunning ? <Badge tone="client">RUNNING</Badge> : null}
                {entry.isManual ? <Badge tone="internal">MANUAL</Badge> : null}
                {!entry.isBillable ? (
                  <Badge tone="warning">NON_BILLABLE</Badge>
                ) : null}
                {!entry.isRunning && me?.id === entry.userId ? (
                  <Popconfirm
                    title="Delete this time entry?"
                    okText="Delete"
                    okButtonProps={{ danger: true }}
                    onConfirm={() => deleteEntry.mutate(entry.id)}
                  >
                    <Button
                      type="text"
                      icon={<DeleteOutlined style={{ fontSize: 18 }} />}
                      aria-label="Delete time entry"
                      style={{
                        width: 26,
                        height: 32,
                        padding: 0,
                        color: "var(--of-on-surface-muted)",
                      }}
                    />
                  </Popconfirm>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}

      {summary.data && summary.data.byUser.length > 0 ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
            gap: 16,
            paddingTop: 8,
            borderTop: "1px solid var(--of-border-subtle)",
          }}
        >
          {summary.data.byUser.map((u) => (
            <div
              key={u.userId}
              style={{ display: "flex", flexDirection: "column" }}
            >
              <span style={labelStyle}>{u.name}</span>
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  lineHeight: "20px",
                  color: "var(--of-primary)",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {formatDuration(u.totalSeconds)}
              </span>
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}
