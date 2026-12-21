import type { Metadata } from "next";
import Link from "next/link";
import { PublicFooter } from "@/components/layout/public-footer";
import { PublicNavbar } from "@/components/layout/public-navbar";
import { AppCard, SectionContainer, StatusBadge } from "@/components/ui";
import {
  orbitflowRadius,
  orbitflowSpacing,
  orbitflowTypography,
} from "@/theme/tokens";

export const metadata: Metadata = {
  title: "About — OrbitFlow",
  description:
    "Why OrbitFlow exists: separating internal engineering execution from structured client review and deliverable approvals.",
};

const PRINCIPLES = [
  {
    title: "Explicit Visibility Boundaries",
    description:
      "Internal sprint work and client-facing milestones should never share an ambiguous thread. Every item carries an explicit INTERNAL or CLIENT_VISIBLE boundary.",
  },
  {
    title: "Calm, Flat-Elevated Clarity",
    description:
      "Delivery teams spend hours inside their project tools. We favor crisp 1px borders, tabular numbers, and predictable layout rhythm over visual clutter.",
  },
  {
    title: "Structured Client Sign-Offs",
    description:
      "Approvals, change requests, and version history belong alongside the work itself—not buried in email threads or chat screenshots.",
  },
] as const;

export default function AboutPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "var(--of-surface)",
      }}
    >
      <PublicNavbar />

      <main
        style={{
          flex: 1,
          paddingBlock: orbitflowSpacing.gutterXl,
        }}
      >
        <SectionContainer
          maxWidth={840}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: orbitflowSpacing.gutterXl,
          }}
        >
          <section
            aria-labelledby="about-title"
            style={{
              paddingTop: orbitflowSpacing.gutterMd,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: orbitflowSpacing.gutterSm,
            }}
          >
            <StatusBadge status="INTERNAL" label="OUR MISSION" />
            <h1
              id="about-title"
              style={{
                fontSize: orbitflowTypography.scale.kpiLg.fontSize,
                fontWeight: orbitflowTypography.scale.kpiLg.fontWeight,
                lineHeight: orbitflowTypography.scale.kpiLg.lineHeight,
                letterSpacing: orbitflowTypography.scale.kpiLg.letterSpacing,
                color: "var(--of-on-surface)",
              }}
            >
              Built to separate internal execution from client review.
            </h1>
            <p
              style={{
                fontSize: orbitflowTypography.scale.bodyMd.fontSize,
                lineHeight: "24px",
                color: "var(--of-on-surface-secondary)",
              }}
            >
              Agencies and product studios usually run two disconnected systems:
              an internal tracker for engineers and designers, plus email or
              spreadsheets for client updates. OrbitFlow brings both sides into
              a single multi-tenant workspace with strict role permissions and
              clean approval workflows.
            </p>
          </section>

          <section
            aria-label="Core Principles"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: orbitflowSpacing.gutterMd,
            }}
          >
            <h2
              style={{
                fontSize: orbitflowTypography.scale.headlineLg.fontSize,
                fontWeight: orbitflowTypography.scale.headlineLg.fontWeight,
                lineHeight: orbitflowTypography.scale.headlineLg.lineHeight,
                color: "var(--of-on-surface)",
              }}
            >
              Product Principles
            </h2>

            <div className="of-grid-3">
              {PRINCIPLES.map((item) => (
                <AppCard
                  key={item.title}
                  padding="lg"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: orbitflowSpacing.gutterSm,
                  }}
                >
                  <h3
                    style={{
                      fontSize: orbitflowTypography.scale.titleMd.fontSize,
                      fontWeight: orbitflowTypography.scale.titleMd.fontWeight,
                      color: "var(--of-on-surface)",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontSize: orbitflowTypography.scale.bodyMd.fontSize,
                      lineHeight: orbitflowTypography.scale.bodyMd.lineHeight,
                      color: "var(--of-on-surface-secondary)",
                    }}
                  >
                    {item.description}
                  </p>
                </AppCard>
              ))}
            </div>
          </section>

          <AppCard
            padding="lg"
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: orbitflowSpacing.gutterMd,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: orbitflowSpacing.gutterXs,
              }}
            >
              <h2
                style={{
                  fontSize: orbitflowTypography.scale.titleMd.fontSize,
                  fontWeight: orbitflowTypography.scale.titleMd.fontWeight,
                  color: "var(--of-on-surface)",
                }}
              >
                Questions or enterprise inquiries?
              </h2>
              <p
                style={{
                  fontSize: orbitflowTypography.scale.bodyMd.fontSize,
                  color: "var(--of-on-surface-secondary)",
                }}
              >
                Reach our team at{" "}
                <span
                  style={{
                    fontFamily: "var(--font-source-code-pro), monospace",
                    color: "var(--of-on-surface)",
                  }}
                >
                  hello@orbitflow.app
                </span>{" "}
                or start a free workspace today.
              </p>
            </div>

            <Link
              href="/register"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "8px 16px",
                borderRadius: orbitflowRadius.sm,
                backgroundColor: "var(--of-primary)",
                color: "var(--of-on-primary)",
                fontSize: orbitflowTypography.scale.bodyMdMedium.fontSize,
                fontWeight: orbitflowTypography.scale.bodyMdMedium.fontWeight,
              }}
            >
              Get Started
            </Link>
          </AppCard>
        </SectionContainer>
      </main>

      <PublicFooter />
    </div>
  );
}
