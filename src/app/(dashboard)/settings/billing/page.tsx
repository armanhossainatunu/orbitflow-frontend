import type { Metadata } from "next";
import { AppCard, EmptyState } from "@/components/ui";

export const metadata: Metadata = {
  title: "Billing & Plan | OrbitFlow",
  description: "Manage your organization subscription and billing.",
};

export default function SettingsBillingPage() {
  return (
    <AppCard padding="xl">
      <EmptyState
        title="Billing & Subscription"
        description="Manage your organization plan, seats, and payment history from the billing portal."
      />
    </AppCard>
  );
}
