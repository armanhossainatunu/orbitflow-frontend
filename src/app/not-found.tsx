import type { Metadata } from "next";
import Link from "next/link";
import {
  AppButton,
  AppCard,
  SectionContainer,
  StatusBadge,
  ThemeToggle,
} from "@/components/ui";
import {
  orbitflowRadius,
  orbitflowSpacing,
  orbitflowTypography,
} from "@/theme/tokens";

export const metadata: Metadata = {
  title: "Page Not Found | OrbitFlow",
  description: "The requested page could not be found.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFoundPage() {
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
          padding: orbitflowSpacing.gutterMd,
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <ThemeToggle />
      </header>

      <main
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <SectionContainer maxWidth={520}>
          <AppCard padding="xl">
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: orbitflowSpacing.gutterMd,
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: orbitflowRadius.md,
                  backgroundColor: "var(--of-internal-bg)",
                  color: "var(--of-internal-fg)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 22,
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="9"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <polygon
                    points="15.5,8.5 13.5,13.5 8.5,15.5 10.5,10.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <StatusBadge status="ARCHIVED" label="404 · NOT FOUND" />

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: orbitflowSpacing.gutterXs,
                }}
              >
                <h1
                  style={{
                    margin: 0,
                    fontSize: orbitflowTypography.scale.headlineLg.fontSize,
                    fontWeight: orbitflowTypography.scale.headlineLg.fontWeight,
                    lineHeight: orbitflowTypography.scale.headlineLg.lineHeight,
                    letterSpacing:
                      orbitflowTypography.scale.headlineLg.letterSpacing,
                    color: "var(--of-on-surface)",
                  }}
                >
                  Page not found
                </h1>
                <p
                  style={{
                    margin: 0,
                    fontSize: orbitflowTypography.scale.bodyMd.fontSize,
                    lineHeight: orbitflowTypography.scale.bodyMd.lineHeight,
                    color: "var(--of-on-surface-secondary)",
                  }}
                >
                  The page you are looking for does not exist or has been moved.
                </p>
              </div>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: orbitflowSpacing.gutterSm,
                  marginTop: orbitflowSpacing.gutterSm,
                }}
              >
                <Link href="/dashboard">
                  <AppButton variant="primary" size="large">
                    Go to Dashboard
                  </AppButton>
                </Link>
                <Link href="/">
                  <AppButton variant="secondary" size="large">
                    Back to Home
                  </AppButton>
                </Link>
              </div>
            </div>
          </AppCard>
        </SectionContainer>
      </main>
    </div>
  );
}
