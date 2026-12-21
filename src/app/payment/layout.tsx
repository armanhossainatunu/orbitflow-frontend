import Link from "next/link";
import type { ReactNode } from "react";
import { AppCard, ThemeToggle } from "@/components/ui";
import { orbitflowRadius, orbitflowSpacing, orbitflowTypography } from "@/theme/tokens";

export default function PaymentLayout({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "var(--of-surface)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <header
        style={{
          height: 60,
          paddingInline: orbitflowSpacing.gutterLg,
          borderBottom: "1px solid var(--of-border)",
          backgroundColor: "var(--of-surface-card)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Link
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: orbitflowSpacing.gutterSm,
          }}
        >
          <span
            style={{
              width: 28,
              height: 28,
              borderRadius: orbitflowRadius.sm,
              backgroundColor: "var(--of-primary)",
              color: "var(--of-on-primary)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="12"
                cy="12"
                r="8"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle cx="12" cy="12" r="3" fill="currentColor" />
            </svg>
          </span>
          <span
            style={{
              fontSize: orbitflowTypography.scale.titleMd.fontSize,
              fontWeight: orbitflowTypography.scale.titleMd.fontWeight,
              color: "var(--of-on-surface)",
            }}
          >
            OrbitFlow
          </span>
        </Link>

        <ThemeToggle />
      </header>

      <main
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: orbitflowSpacing.gutterLg,
        }}
      >
        <div style={{ width: "100%", maxWidth: 480 }}>
          <AppCard padding="xl">{children}</AppCard>
        </div>
      </main>
    </div>
  );
}
