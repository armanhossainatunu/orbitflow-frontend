import type { ReactNode } from "react";
import { DashboardShell } from "@/components/layout/master-shell.client";
import { AuthGuard } from "@/features/auth/components/auth-guard.client";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <AuthGuard>
      <DashboardShell>{children}</DashboardShell>
    </AuthGuard>
  );
}
