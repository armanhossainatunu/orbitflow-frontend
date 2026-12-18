"use client";

import {
  BellOutlined,
  DownOutlined,
  LogoutOutlined,
  MenuOutlined,
  SearchOutlined,
  SettingOutlined,
  UserOutlined,
} from "@ant-design/icons";
import type { MenuProps } from "antd";
import { Badge, Button, Dropdown, Popover, Space } from "antd";
import Link from "next/link";
import { useMemo } from "react";
import { StatusBadge, ThemeToggle } from "@/components/ui";
import {
  selectActiveOrgId,
  setActiveOrgId,
  useAppDispatch,
  useAppSelector,
} from "@/store";
import { orbitflowRadius, orbitflowSpacing, orbitflowTypography } from "@/theme/tokens";

const DEMO_ORGS = [
  { id: "org_devforge", name: "Dev Forge Studio", role: "ORG_ADMIN" },
  { id: "org_acme", name: "Acme Product Lab", role: "MEMBER" },
] as const;

const DEMO_NOTIFICATIONS = [
  {
    id: "n1",
    title: "Checkout Prototype v2 needs review",
    time: "12m ago",
    status: "CHANGES_REQUESTED" as const,
  },
  {
    id: "n2",
    title: "Brand Architecture approved by Acme",
    time: "1h ago",
    status: "APPROVED" as const,
  },
] as const;

interface AppHeaderProps {
  breadcrumbLabel?: string;
  onOpenMobileMenu: () => void;
}

export function AppHeader({
  breadcrumbLabel = "Workspace",
  onOpenMobileMenu,
}: AppHeaderProps) {
  const dispatch = useAppDispatch();
  const activeOrgId = useAppSelector(selectActiveOrgId) ?? DEMO_ORGS[0].id;

  const activeOrg = useMemo(
    () => DEMO_ORGS.find((org) => org.id === activeOrgId) ?? DEMO_ORGS[0],
    [activeOrgId],
  );

  const orgMenuItems: MenuProps["items"] = DEMO_ORGS.map((org) => ({
    key: org.id,
    label: (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: orbitflowSpacing.gutterMd,
        }}
      >
        <span>{org.name}</span>
        <StatusBadge status="INTERNAL" label={org.role} />
      </div>
    ),
    onClick: () => dispatch(setActiveOrgId(org.id)),
  }));

  const userMenuItems: MenuProps["items"] = [
    {
      key: "profile",
      icon: <UserOutlined />,
      label: <Link href="/settings/profile">Profile &amp; Security</Link>,
    },
    {
      key: "settings",
      icon: <SettingOutlined />,
      label: <Link href="/settings">Organization Settings</Link>,
    },
    { type: "divider" },
    {
      key: "logout",
      icon: <LogoutOutlined />,
      danger: true,
      label: <Link href="/login">Sign Out</Link>,
    },
  ];

  const notificationContent = (
    <div
      style={{
        width: 300,
        display: "flex",
        flexDirection: "column",
        gap: orbitflowSpacing.gutterSm,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span
          style={{
            fontSize: orbitflowTypography.scale.bodyMdMedium.fontSize,
            fontWeight: orbitflowTypography.scale.bodyMdMedium.fontWeight,
            color: "var(--of-on-surface)",
          }}
        >
          Notifications
        </span>
        <Link
          href="/notifications"
          style={{
            fontSize: orbitflowTypography.scale.labelSm.fontSize,
            color: "var(--of-primary)",
          }}
        >
          View all
        </Link>
      </div>
      <Space
        orientation="vertical"
        size={orbitflowSpacing.gutterXs}
        style={{ width: "100%" }}
      >
        {DEMO_NOTIFICATIONS.map((item) => (
          <div
            key={item.id}
            style={{
              padding: orbitflowSpacing.gutterSm,
              borderRadius: orbitflowRadius.sm,
              backgroundColor: "var(--of-surface)",
              border: "1px solid var(--of-border)",
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: orbitflowSpacing.gutterXs,
              }}
            >
              <StatusBadge status={item.status} />
              <span
                style={{
                  fontSize: orbitflowTypography.scale.labelSm.fontSize,
                  color: "var(--of-on-surface-muted)",
                }}
              >
                {item.time}
              </span>
            </div>
            <span
              style={{
                fontSize: orbitflowTypography.scale.bodyMd.fontSize,
                color: "var(--of-on-surface)",
              }}
            >
              {item.title}
            </span>
          </div>
        ))}
      </Space>
    </div>
  );

  return (
    <header
      style={{
        height: 60,
        flexShrink: 0,
        backgroundColor: "var(--of-surface-card)",
        borderBottom: "1px solid var(--of-border)",
        paddingInline: orbitflowSpacing.gutterLg,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: orbitflowSpacing.gutterMd,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: orbitflowSpacing.gutterSm,
          minWidth: 0,
        }}
      >
        <Button
          type="text"
          className="of-app-mobile-only"
          aria-label="Open sidebar navigation"
          icon={<MenuOutlined />}
          onClick={onOpenMobileMenu}
          style={{ color: "var(--of-on-surface)" }}
        />

        <Dropdown menu={{ items: orgMenuItems }} trigger={["click"]}>
          <Button
            type="text"
            size="small"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              color: "var(--of-on-surface)",
              fontWeight: 500,
              paddingInline: 8,
            }}
          >
            <span>{activeOrg.name}</span>
            <DownOutlined style={{ fontSize: 11 }} />
          </Button>
        </Dropdown>

        <span
          aria-hidden="true"
          style={{ color: "var(--of-on-surface-muted)" }}
        >
          /
        </span>
        <span
          style={{
            fontSize: orbitflowTypography.scale.bodyMdMedium.fontSize,
            fontWeight: orbitflowTypography.scale.bodyMdMedium.fontWeight,
            color: "var(--of-on-surface-secondary)",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {breadcrumbLabel}
        </span>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: orbitflowSpacing.gutterSm,
          flexShrink: 0,
        }}
      >
        <button
          type="button"
          className="of-search-trigger"
          aria-label="Search tasks and projects"
          style={{
            width: 240,
            height: 36,
            paddingInline: 10,
            borderRadius: orbitflowRadius.md,
            backgroundColor: "var(--of-surface)",
            border: "1px solid var(--of-border)",
            alignItems: "center",
            justifyContent: "space-between",
            gap: orbitflowSpacing.gutterSm,
            color: "var(--of-on-surface-muted)",
            cursor: "pointer",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: orbitflowSpacing.gutterXs,
              fontSize: orbitflowTypography.scale.bodyMd.fontSize,
            }}
          >
            <SearchOutlined />
            <span>Search tasks...</span>
          </span>
          <kbd
            style={{
              padding: "1px 6px",
              borderRadius: orbitflowRadius.sm,
              backgroundColor: "var(--of-surface-card)",
              border: "1px solid var(--of-border)",
              fontFamily: "var(--font-source-code-pro), monospace",
              fontSize: 11,
            }}
          >
            ⌘K
          </kbd>
        </button>

        <Popover
          content={notificationContent}
          trigger="click"
          placement="bottomRight"
        >
          <Badge dot color="var(--of-primary)" offset={[-6, 6]}>
            <Button
              type="default"
              aria-label="Notifications"
              icon={<BellOutlined />}
              style={{
                borderRadius: orbitflowRadius.sm,
                borderColor: "var(--of-border)",
                backgroundColor: "var(--of-surface-card)",
                color: "var(--of-on-surface-secondary)",
              }}
            />
          </Badge>
        </Popover>

        <ThemeToggle />

        <Dropdown menu={{ items: userMenuItems }} trigger={["click"]}>
          <Button
            type="default"
            aria-label="User menu"
            style={{
              borderRadius: orbitflowRadius.sm,
              borderColor: "var(--of-border)",
              backgroundColor: "var(--of-surface-card)",
              color: "var(--of-on-surface)",
              paddingInline: 10,
              fontWeight: 500,
            }}
          >
            AR
          </Button>
        </Dropdown>
      </div>
    </header>
  );
}
