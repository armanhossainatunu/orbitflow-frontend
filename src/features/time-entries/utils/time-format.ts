/** 5400 -> "1h 30m", 45 -> "0m", 3661 with seconds -> "1:01:01" */
export function formatDuration(
  totalSeconds: number,
  withSeconds = false,
): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  if (withSeconds) {
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${hours}:${pad(minutes)}:${pad(seconds)}`;
  }
  if (hours > 0) return `${hours}h ${minutes}m`;
  return safe > 0 && minutes === 0 ? "<1m" : `${minutes}m`;
}

/** Seconds -> hours with one decimal, e.g. 5400 -> 1.5 */
export function toHours(totalSeconds: number): number {
  return Math.round((totalSeconds / 3600) * 10) / 10;
}

/** Value for an <input type="datetime-local"> in the browser's own time zone. */
export function toLocalInputValue(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours(),
  )}:${pad(date.getMinutes())}`;
}

/** "2026-12-20T14:05" from a datetime-local input -> ISO string with offset (UTC). */
export function localInputToIso(value: string): string {
  return new Date(value).toISOString();
}

/** Minutes the browser is ahead of UTC, e.g. 360 in Dhaka. */
export function browserTzOffsetMinutes(): number {
  return -new Date().getTimezoneOffset();
}

/** Monday of the week holding `date`, as YYYY-MM-DD in local time. */
export function mondayOf(date: Date): string {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const weekday = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - weekday);
  return toDateOnly(d);
}

export function toDateOnly(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Shift a YYYY-MM-DD by whole days. */
export function addDays(dateOnly: string, days: number): string {
  const [y, m, d] = dateOnly.split("-").map(Number);
  return toDateOnly(new Date(y, m - 1, d + days));
}

export function formatDayLabel(dateOnly: string): {
  weekday: string;
  day: string;
} {
  const [y, m, d] = dateOnly.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return {
    weekday: date.toLocaleDateString("en-US", { weekday: "short" }),
    day: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
  };
}

export function formatEntryTime(iso: string): string {
  return new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}
