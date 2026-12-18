import Link from "next/link";
import type { ReactNode } from "react";
import { AppCard, ThemeToggle } from "@/components/ui";
import { orbitflowRadius, orbitflowSpacing, orbitflowTypography } from "@/theme/tokens";

export interface AuthShellProps {
  children: ReactNode;
}

export function AuthShell({ children }: AuthShellProps) {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "var(--of-surface)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          padding: orbitflowSpacing.gutterMd,
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <ThemeToggle />
      </div>

      <main
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: orbitflowSpacing.gutterLg,
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 420,
            display: "flex",
            flexDirection: "column",
            gap: orbitflowSpacing.gutterLg,
          }}
        >
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Link
              href="/"
              aria-label="OrbitFlow Home"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: orbitflowSpacing.gutterSm,
              }}
            >
              <span
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: orbitflowRadius.sm,
                  backgroundColor: "var(--of-primary)",
                  color: "var(--of-on-primary)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="20"
                  height="20"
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
          </div>

          <AppCard padding="xl">{children}</AppCard>

          <footer
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: orbitflowSpacing.gutterMd,
              fontSize: orbitflowTypography.scale.labelSm.fontSize,
              color: "var(--of-on-surface-muted)",
            }}
          >
            <Link href="/">Home</Link>
            <span aria-hidden="true">·</span>
            <Link href="/privacy">Privacy</Link>
            <span aria-hidden="true">·</span>
            <Link href="/pricing">Pricing</Link>
          </footer>
        </div>
      </main>
    </div>
  );
}
