import type { Metadata } from "next";
import { EmptyState } from "@/components/ui";

export const metadata: Metadata = {
  title: "Billing & Plan | OrbitFlow",
  description: "Manage your organization subscription and billing.",
};

export default function SettingsBillingPage() {
  return (
    <EmptyState
      title="Billing & Subscription"
      description="Manage your organization plan, seats, and payment history from the billing portal."
    />
  );
}
