import type { ReactNode } from "react";
import { DashboardShell } from "@/components/layout/master-shell.client";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <DashboardShell>{children}</DashboardShell>;
}
