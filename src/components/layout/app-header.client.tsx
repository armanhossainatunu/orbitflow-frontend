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
import { useQueryClient } from "@tanstack/react-query";
import type { MenuProps } from "antd";
import { Badge, Button, Dropdown, Popover, Space } from "antd";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo } from "react";
import { StatusBadge, ThemeToggle } from "@/components/ui";
import { useLogoutMutation, useMe } from "@/features/auth/hooks/use-auth";
import {
  getStoredOrgId,
  persistActiveOrgId,
} from "@/features/organizations/api/organizations.api";
import { useMyOrganizationsQuery } from "@/features/organizations/hooks/use-organizations";
import { queryKeys } from "@/lib/query/query-keys";
import {
  resetUiState,
  selectActiveOrgId,
  setActiveOrgId,
  useAppDispatch,
  useAppSelector,
} from "@/store";
import { orbitflowRadius, orbitflowSpacing, orbitflowTypography } from "@/theme/tokens";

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
  const router = useRouter();
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();
  const reduxOrgId = useAppSelector(selectActiveOrgId);

  const meQuery = useMe();
  const orgsQuery = useMyOrganizationsQuery();
  const logoutMutation = useLogoutMutation();

  const orgs = orgsQuery.data ?? [];
  const resolvedOrgId =
    reduxOrgId ?? getStoredOrgId() ?? orgs[0]?.id ?? null;

  useEffect(() => {
    if (resolvedOrgId && resolvedOrgId !== reduxOrgId) {
      persistActiveOrgId(resolvedOrgId);
      dispatch(setActiveOrgId(resolvedOrgId));
    }
  }, [resolvedOrgId, reduxOrgId, dispatch]);

  const activeOrg = useMemo(
    () => orgs.find((org) => org.id === resolvedOrgId) ?? orgs[0] ?? null,
    [orgs, resolvedOrgId],
  );

  const userInitials = useMemo(() => {
    const displayName = meQuery.data?.name ?? meQuery.data?.email ?? "OF";
    const parts = displayName.trim().split(/\s+/);
    if (parts.length >= 2) {
      return `${parts[0]?.[0] ?? ""}${parts[1]?.[0] ?? ""}`.toUpperCase();
    }
    return displayName.slice(0, 2).toUpperCase();
  }, [meQuery.data]);

  const handleSelectOrg = (orgId: string) => {
    persistActiveOrgId(orgId);
    dispatch(setActiveOrgId(orgId));
    void queryClient.invalidateQueries({ queryKey: queryKeys.workspaces.all });
    void queryClient.invalidateQueries({ queryKey: queryKeys.projects.all });
    void queryClient.invalidateQueries({ queryKey: queryKeys.tasks.all });
    void queryClient.invalidateQueries({
      queryKey: queryKeys.organizations.details(),
    });
  };

  const handleLogout = async () => {
    await logoutMutation.mutateAsync();
    dispatch(resetUiState());
    router.push("/login");
  };

  const orgMenuItems: MenuProps["items"] =
    orgs.length > 0
      ? orgs.map((org) => ({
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
              {org.role ? <StatusBadge status="INTERNAL" label={org.role} /> : null}
            </div>
          ),
          onClick: () => handleSelectOrg(org.id),
        }))
      : [
          {
            key: "create-org",
            label: <Link href="/settings">Create Organization</Link>,
          },
        ];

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
      label: "Sign Out",
      onClick: () => void handleLogout(),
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
            <span>{activeOrg?.name ?? "Select Organization"}</span>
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
            {userInitials}
          </Button>
        </Dropdown>
      </div>
    </header>
  );
}
