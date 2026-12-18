"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { orbitflowSpacing } from "@/theme/tokens";
import { AppHeader } from "./app-header.client";
import { AppSidebar } from "./app-sidebar.client";

export interface AppShellProps {
  children: ReactNode;
  breadcrumbLabel?: string;
}

export function AppShell({ children, breadcrumbLabel }: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        backgroundColor: "var(--of-surface)",
      }}
    >
      <AppSidebar
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      <div
        style={{
          flex: 1,
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <AppHeader
          breadcrumbLabel={breadcrumbLabel}
          onOpenMobileMenu={() => setMobileOpen(true)}
        />
        <main
          style={{
            flex: 1,
            padding: orbitflowSpacing.pageMargin,
          }}
        >
          <div
            style={{
              maxWidth: 1280,
              marginInline: "auto",
            }}
          >
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
