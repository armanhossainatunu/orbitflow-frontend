import type { Metadata } from "next";
import { ProfileSecuritySettings } from "@/features/organizations/components/ProfileSecuritySettings";

export const metadata: Metadata = {
  title: "Profile & Security | OrbitFlow",
  description: "Manage your personal profile and account password.",
};

export default function SettingsProfilePage() {
  return <ProfileSecuritySettings />;
}
