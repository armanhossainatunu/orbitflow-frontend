import Link from "next/link";
import type { ReactNode } from "react";
import { StatusBadge } from "@/components/ui";
import { orbitflowSpacing, orbitflowTypography } from "@/theme/tokens";
import { ProjectTabs } from "./project-tabs.client";

export interface ProjectShellProps {
  children: ReactNode;
  projectId: string;
  projectName?: string;
  workspaceName?: string;
  visibility?: "INTERNAL" | "CLIENT";
  description?: string;
  deliverablesCount?: number;
  actions?: ReactNode;
}

export function ProjectShell({
  children,
  projectId,
  projectName = "Project",
  workspaceName = "Workspace",
  visibility = "INTERNAL",
  description,
  deliverablesCount,
  actions,
}: ProjectShellProps) {
  const basePath = `/projects/${projectId}`;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: orbitflowSpacing.gutterLg,
      }}
    >
      <nav
        aria-label="Project Breadcrumb"
        style={{
          display: "flex",
          alignItems: "center",
          gap: orbitflowSpacing.gutterSm,
          fontSize: orbitflowTypography.scale.bodyMdMedium.fontSize,
          fontWeight: orbitflowTypography.scale.bodyMdMedium.fontWeight,
        }}
      >
        <Link
          href="/workspaces"
          style={{ color: "var(--of-on-surface-muted)" }}
        >
          Workspaces
        </Link>
        <span aria-hidden="true" style={{ color: "var(--of-on-surface-muted)" }}>
          /
        </span>
        <span style={{ color: "var(--of-on-surface-muted)" }}>
          {workspaceName}
        </span>
        <span aria-hidden="true" style={{ color: "var(--of-on-surface-muted)" }}>
          /
        </span>
        <span style={{ color: "var(--of-on-surface)" }}>{projectName}</span>
      </nav>

      <section
        aria-label="Project Header"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: orbitflowSpacing.gutterMd,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: orbitflowSpacing.gutterXs,
            minWidth: 0,
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: orbitflowSpacing.gutterSm,
            }}
          >
            <h1
              style={{
                fontSize: orbitflowTypography.scale.headlineLg.fontSize,
                fontWeight: orbitflowTypography.scale.headlineLg.fontWeight,
                lineHeight: orbitflowTypography.scale.headlineLg.lineHeight,
                letterSpacing:
                  orbitflowTypography.scale.headlineLg.letterSpacing,
                color: "var(--of-on-surface)",
              }}
            >
              {projectName}
            </h1>
            <StatusBadge status={visibility} />
            <StatusBadge status="ACTIVE" />
          </div>
          {description ? (
            <p
              style={{
                fontSize: orbitflowTypography.scale.bodyMd.fontSize,
                lineHeight: orbitflowTypography.scale.bodyMd.lineHeight,
                color: "var(--of-on-surface-secondary)",
              }}
            >
              {description}
            </p>
          ) : null}
        </div>

        {actions ? (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: orbitflowSpacing.gutterSm,
              flexShrink: 0,
            }}
          >
            {actions}
          </div>
        ) : null}
      </section>

      <ProjectTabs
        basePath={basePath}
        deliverablesCount={deliverablesCount}
      />

      <div>{children}</div>
    </div>
  );
}
