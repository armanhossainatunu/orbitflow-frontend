"use client";

import { CheckOutlined } from "@ant-design/icons";
import Link from "next/link";
import { useState } from "react";
import { AppButton, AppCard, StatusBadge } from "@/components/ui";
import { orbitflowRadius, orbitflowSpacing, orbitflowTypography } from "@/theme/tokens";

type BillingInterval = "monthly" | "yearly";

interface PlanItem {
  name: string;
  description: string;
  monthlyPrice: string;
  yearlyPrice: string;
  periodLabel: string;
  highlighted?: boolean;
  badge?: string;
  features: readonly string[];
  ctaLabel: string;
  ctaHref: string;
}

const PLANS: readonly PlanItem[] = [
  {
    name: "Free",
    description: "For small internal teams getting started.",
    monthlyPrice: "$0",
    yearlyPrice: "$0",
    periodLabel: "/ mo",
    features: [
      "Up to 1 workspace",
      "Up to 5 members",
      "Up to 3 projects",
      "Basic Kanban boards",
    ],
    ctaLabel: "Get Started",
    ctaHref: "/register",
  },
  {
    name: "Pro",
    description: "For studios & agencies running client portals.",
    monthlyPrice: "$29",
    yearlyPrice: "$23",
    periodLabel: "/ mo",
    highlighted: true,
    badge: "Most Popular",
    features: [
      "Unlimited internal & client workspaces",
      "Up to 25 members",
      "Gantt Timeline & dependencies",
      "Deliverable Versioning & Client Portal",
    ],
    ctaLabel: "Upgrade to Pro",
    ctaHref: "/register?plan=pro",
  },
  {
    name: "Enterprise",
    description: "For multi-org delivery & compliance teams.",
    monthlyPrice: "Custom",
    yearlyPrice: "Custom",
    periodLabel: "",
    features: [
      "Unlimited members & storage",
      "Priority support",
      "Custom SLA",
      "Dedicated audit logs",
    ],
    ctaLabel: "Contact Sales",
    ctaHref: "/about",
  },
];

export function PricingPlans() {
  const [interval, setInterval] = useState<BillingInterval>("monthly");

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: orbitflowSpacing.gutterXl,
      }}
    >
      <div style={{ display: "flex", justifyContent: "center" }}>
        <div
          role="tablist"
          aria-label="Billing interval"
          style={{
            display: "inline-flex",
            alignItems: "center",
            padding: 4,
            borderRadius: orbitflowRadius.md,
            backgroundColor: "var(--of-surface-card)",
            border: "1px solid var(--of-border)",
            gap: 4,
          }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={interval === "monthly"}
            onClick={() => setInterval("monthly")}
            style={{
              padding: "6px 16px",
              borderRadius: orbitflowRadius.sm,
              border: "none",
              cursor: "pointer",
              backgroundColor:
                interval === "monthly"
                  ? "var(--of-internal-bg)"
                  : "transparent",
              color:
                interval === "monthly"
                  ? "var(--of-internal-fg)"
                  : "var(--of-on-surface-secondary)",
              fontSize: orbitflowTypography.scale.bodyMdMedium.fontSize,
              fontWeight: orbitflowTypography.scale.bodyMdMedium.fontWeight,
            }}
          >
            Monthly
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={interval === "yearly"}
            onClick={() => setInterval("yearly")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: orbitflowSpacing.gutterXs,
              padding: "6px 16px",
              borderRadius: orbitflowRadius.sm,
              border: "none",
              cursor: "pointer",
              backgroundColor:
                interval === "yearly"
                  ? "var(--of-internal-bg)"
                  : "transparent",
              color:
                interval === "yearly"
                  ? "var(--of-internal-fg)"
                  : "var(--of-on-surface-secondary)",
              fontSize: orbitflowTypography.scale.bodyMdMedium.fontSize,
              fontWeight: orbitflowTypography.scale.bodyMdMedium.fontWeight,
            }}
          >
            <span>Yearly</span>
            <StatusBadge status="ACTIVE" label="Save 20%" />
          </button>
        </div>
      </div>

      <section aria-label="Pricing Plans" className="of-grid-3">
        {PLANS.map((plan) => {
          const price =
            interval === "yearly" ? plan.yearlyPrice : plan.monthlyPrice;

          return (
            <AppCard
              key={plan.name}
              highlighted={plan.highlighted}
              padding="xl"
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: orbitflowSpacing.gutterLg,
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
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
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: orbitflowSpacing.gutterSm,
                    }}
                  >
                    <h2
                      style={{
                        fontSize: orbitflowTypography.scale.titleMd.fontSize,
                        fontWeight: orbitflowTypography.scale.titleMd.fontWeight,
                        color: "var(--of-on-surface)",
                      }}
                    >
                      {plan.name}
                    </h2>
                    {plan.badge ? (
                      <StatusBadge status="INTERNAL" label={plan.badge} />
                    ) : null}
                  </div>
                  <p
                    style={{
                      fontSize: orbitflowTypography.scale.bodyMd.fontSize,
                      lineHeight: orbitflowTypography.scale.bodyMd.lineHeight,
                      color: "var(--of-on-surface-muted)",
                    }}
                  >
                    {plan.description}
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: orbitflowSpacing.gutterXs,
                    paddingTop: orbitflowSpacing.gutterXs,
                  }}
                >
                  <span
                    style={{
                      fontSize: orbitflowTypography.scale.kpiLg.fontSize,
                      fontWeight: orbitflowTypography.scale.kpiLg.fontWeight,
                      lineHeight: orbitflowTypography.scale.kpiLg.lineHeight,
                      letterSpacing:
                        orbitflowTypography.scale.kpiLg.letterSpacing,
                      fontVariantNumeric: "tabular-nums",
                      color: "var(--of-on-surface)",
                    }}
                  >
                    {price}
                  </span>
                  {plan.periodLabel ? (
                    <span
                      style={{
                        fontSize: orbitflowTypography.scale.bodyMd.fontSize,
                        color: "var(--of-on-surface-muted)",
                      }}
                    >
                      {plan.periodLabel}
                    </span>
                  ) : null}
                </div>

                <ul
                  style={{
                    listStyle: "none",
                    paddingTop: orbitflowSpacing.gutterMd,
                    borderTop: "1px solid var(--of-border-subtle)",
                    display: "flex",
                    flexDirection: "column",
                    gap: orbitflowSpacing.gutterSm,
                  }}
                >
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: orbitflowSpacing.gutterSm,
                      }}
                    >
                      <CheckOutlined
                        style={{
                          fontSize: 14,
                          color: plan.highlighted
                            ? "var(--of-primary)"
                            : "var(--of-client-fg)",
                        }}
                      />
                      <span
                        style={{
                          fontSize: orbitflowTypography.scale.bodyMd.fontSize,
                          lineHeight: orbitflowTypography.scale.bodyMd.lineHeight,
                          color: "var(--of-on-surface-secondary)",
                        }}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link href={plan.ctaHref} style={{ display: "block" }}>
                <AppButton
                  variant={plan.highlighted ? "primary" : "secondary"}
                  block
                >
                  {plan.ctaLabel}
                </AppButton>
              </Link>
            </AppCard>
          );
        })}
      </section>
    </div>
  );
}
