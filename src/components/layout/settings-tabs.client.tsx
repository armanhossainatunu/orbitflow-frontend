"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { orbitflowSpacing, orbitflowTypography } from "@/theme/tokens";

const SETTINGS_TABS = [
  { label: "General", href: "/settings", exact: true },
  { label: "Members", href: "/settings/members", exact: false },
  { label: "Billing", href: "/settings/billing", exact: false },
  { label: "Audit Logs", href: "/settings/audit-logs", exact: false },
  { label: "Profile & Security", href: "/settings/profile", exact: false },
] as const;

export function SettingsTabs() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Settings Sections"
      style={{
        borderBottom: "1px solid var(--of-border)",
        display: "flex",
        alignItems: "center",
        gap: orbitflowSpacing.gutterLg,
        overflowX: "auto",
      }}
    >
      {SETTINGS_TABS.map((tab) => {
        const isActive = tab.exact
          ? pathname === tab.href
          : pathname.startsWith(tab.href);

        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={isActive ? "page" : undefined}
            style={{
              display: "inline-flex",
              alignItems: "center",
              paddingBottom: orbitflowSpacing.gutterSm,
              borderBottom: isActive
                ? "2px solid var(--of-primary)"
                : "2px solid transparent",
              color: isActive
                ? "var(--of-primary)"
                : "var(--of-on-surface-secondary)",
              fontSize: orbitflowTypography.scale.bodyMdMedium.fontSize,
              fontWeight: orbitflowTypography.scale.bodyMdMedium.fontWeight,
              whiteSpace: "nowrap",
            }}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
