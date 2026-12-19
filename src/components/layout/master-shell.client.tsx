"use client";

import {
  ApartmentOutlined, AppstoreOutlined, BellOutlined, CheckSquareOutlined,
  DashboardOutlined, DownOutlined, FileDoneOutlined, MenuOutlined, MoonOutlined,
  ProjectOutlined, RightOutlined, SettingOutlined, SunOutlined,
} from "@ant-design/icons";
import { Avatar, Button, ConfigProvider, Drawer, Dropdown, Skeleton } from "antd";
import type { MenuProps } from "antd";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { type CSSProperties, type ReactNode, useEffect, useState } from "react";
import { getAntdTheme } from "@/theme/antd-theme";
import { type OrbitflowColorMode, orbitflowColors, orbitflowMotion } from "@/theme/tokens";
import { OrganizationScopeProvider, useOrganizationScope } from "./organization-scope.client";
import styles from "./master-shell.module.css";

function shellTokens(mode: OrbitflowColorMode) {
  const p = orbitflowColors[mode];
  return {
    "--of-primary": p.primary, "--of-primary-hover": p.primaryHover, "--of-on-primary": p.onPrimary,
    "--of-surface": p.surface, "--of-card": p.surfaceCard, "--of-text": p.onSurface,
    "--of-secondary": p.onSurfaceSecondary, "--of-muted": p.onSurfaceMuted, "--of-border": p.border,
    "--of-subtle": p.borderSubtle, "--of-internal": p.internalContainer, "--of-on-internal": p.onInternalContainer,
    "--of-client": p.clientContainer, "--of-on-client": p.onClientContainer, "--of-error": p.onErrorContainer,
    "--of-motion": `${orbitflowMotion.surfaceEnter.durationMs}ms`, "--of-easing": orbitflowMotion.surfaceEnter.timingFunction,
  } as CSSProperties & Record<`--of-${string}`, string>;
}

const navigation = [
  { href: "/dashboard", label: "Dashboard", icon: <DashboardOutlined /> },
  { href: "/workspaces", label: "Workspaces", icon: <AppstoreOutlined /> },
  { href: "/settings", label: "Organizations", icon: <ApartmentOutlined /> },
];
const upcoming = [
  { label: "My work", icon: <CheckSquareOutlined /> },
  { label: "Projects", icon: <ProjectOutlined /> },
  { label: "Deliverables", icon: <FileDoneOutlined /> },
  { label: "Notifications", icon: <BellOutlined /> },
];

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { organization } = useOrganizationScope();
  return (
    <div className={styles.sidebarContent}>
      <Link href="/dashboard" className={styles.brand} onClick={onNavigate}>
        <span className={styles.brandMark}><span /></span>
        <span><strong>OrbitFlow</strong><small>Workspace console</small></span>
      </Link>
      <div className={styles.navLabel}>WORKSPACE</div>
      <nav className={styles.nav} aria-label="Workspace navigation">
        {navigation.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link key={item.href} href={item.href} onClick={onNavigate} className={`${styles.navLink} ${active ? styles.active : ""}`} aria-current={active ? "page" : undefined}>
              <span className={styles.navIcon}>{item.icon}</span>{item.label}
            </Link>
          );
        })}
      </nav>
      <div className={styles.navLabelSecondary}>COLLABORATION</div>
      <div className={styles.nav} aria-label="Upcoming modules">
        {upcoming.map((item) => <div key={item.label} className={styles.upcoming} aria-disabled="true"><span className={styles.navIcon}>{item.icon}</span>{item.label}<small>Soon</small></div>)}
      </div>
      <div className={styles.sidebarBottom}>
        <div className={styles.orgAvatar}>{organization?.name.charAt(0).toUpperCase() ?? <SettingOutlined />}</div>
        <div className={styles.orgMeta}><strong>{organization?.name ?? "No organization"}</strong><small>{organization?.role?.replaceAll("_", " ") ?? "Organization space"}</small></div>
      </div>
    </div>
  );
}

function ShellContent({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { organization, organizations, isPending, selectOrganization } = useOrganizationScope();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mode, setMode] = useState<OrbitflowColorMode>("light");
  useEffect(() => {
    try {
      if (window.localStorage.getItem("orbitflow_color_mode") === "dark") setMode("dark");
    } catch { /* Use the default mode when storage is unavailable. */ }
  }, []);
  function toggleMode() {
    const next = mode === "light" ? "dark" : "light";
    setMode(next);
    try { window.localStorage.setItem("orbitflow_color_mode", next); } catch { /* Keep the current session mode. */ }
  }
  const current = navigation.find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`));
  const items: MenuProps["items"] = [
    ...organizations.map((org) => ({ key: `org:${org.id}`, label: org.name })),
    { type: "divider" }, { key: "manage", label: "Manage organizations", icon: <SettingOutlined /> },
  ];
  const onMenuClick: MenuProps["onClick"] = ({ key }) => {
    if (key === "manage") router.push("/settings");
    else if (key.startsWith("org:")) selectOrganization(key.slice(4));
  };
  const tokens = shellTokens(mode);
  return (
    <ConfigProvider theme={getAntdTheme(mode)}>
      <div className={styles.shell} style={tokens}>
        <aside className={styles.sidebar}><Sidebar /></aside>
        <Drawer title="Navigation" placement="left" size={280} open={drawerOpen} onClose={() => setDrawerOpen(false)} styles={{ body: { padding: 0 } }}>
          <div style={tokens} className={styles.drawerContent}><Sidebar onNavigate={() => setDrawerOpen(false)} /></div>
        </Drawer>
        <div className={styles.main}>
          <header className={styles.header}>
            <div className={styles.breadcrumb}>
              <Button className={styles.mobileMenu} type="text" icon={<MenuOutlined />} aria-label="Open navigation" onClick={() => setDrawerOpen(true)} />
              <span className={styles.breadcrumbRoot}>Console</span><RightOutlined className={styles.crumbArrow} /><strong>{current?.label ?? "Workspace"}</strong>
            </div>
            <div className={styles.headerActions}>
              <Button type="text" icon={mode === "light" ? <MoonOutlined /> : <SunOutlined />} aria-label={`Switch to ${mode === "light" ? "dark" : "light"} mode`} onClick={toggleMode} />
              <Dropdown menu={{ items, onClick: onMenuClick }} trigger={["click"]}>
                <Button className={styles.orgSwitch} aria-label="Switch organization">
                  {isPending ? <Skeleton.Avatar active size="small" /> : <Avatar size="small" className={styles.switchAvatar}>{organization?.name.charAt(0).toUpperCase() ?? <ApartmentOutlined />}</Avatar>}
                  <span className={styles.switchName}>{organization?.name ?? "Organizations"}</span><DownOutlined />
                </Button>
              </Dropdown>
            </div>
          </header>
          <div className={styles.content}>{children}</div>
        </div>
      </div>
    </ConfigProvider>
  );
}

export function DashboardShell({ children }: { children: ReactNode }) {
  return <OrganizationScopeProvider><ShellContent>{children}</ShellContent></OrganizationScopeProvider>;
}
