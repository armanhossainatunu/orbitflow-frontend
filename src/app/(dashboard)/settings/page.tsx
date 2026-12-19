import type { Metadata } from "next";
import { OrganizationGeneralSettings } from "@/features/organizations/components/OrganizationGeneralSettings";

export const metadata: Metadata = {
  title: "General Settings | OrbitFlow",
  description: "Manage organization details, logo, and workspace URL.",
};

export default function SettingsGeneralPage() {
  return <OrganizationGeneralSettings />;
}
