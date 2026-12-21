import type { Metadata } from "next";
import { OrganizationMembersPanel } from "@/features/organizations/components/OrganizationMembersPanel";

export const metadata: Metadata = {
  title: "Members & Invitations | OrbitFlow",
  description: "Manage organization team members, roles, and invitations.",
};

export default function SettingsMembersPage() {
  return <OrganizationMembersPanel />;
}
