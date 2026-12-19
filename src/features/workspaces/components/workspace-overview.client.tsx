"use client";

import { ApartmentOutlined, AppstoreOutlined, ArrowRightOutlined, TeamOutlined } from "@ant-design/icons";
import { Alert, Button, Card, Empty, Skeleton } from "antd";
import Link from "next/link";
import { useOrganizationScope } from "@/components/layout/organization-scope.client";
import { useWorkspaces } from "../hooks/use-workspaces";
import { WorkspaceCard } from "./workspace-card";
import styles from "./workspaces.module.css";

export function WorkspaceOverview() {
  const { organization, organizations, isPending, error, refresh } = useOrganizationScope();
  const query = useWorkspaces({ organizationId: organization?.id ?? "" });
  const workspaces = query.data ?? [];
  const metrics = [
    { label: "Organizations", value: organizations.length, icon: <ApartmentOutlined /> },
    { label: "Internal workspaces", value: workspaces.filter((item) => item.type === "INTERNAL").length, icon: <AppstoreOutlined /> },
    { label: "Client workspaces", value: workspaces.filter((item) => item.type === "CLIENT").length, icon: <TeamOutlined /> },
  ];
  return (
    <section className={styles.page}>
      <div className={styles.heading}>
        <div>
          <span className={styles.eyebrow}>COMMAND DASHBOARD</span>
          <h1>Workspace overview</h1>
          <p>{organization ? `A snapshot of ${organization.name}.` : "Your organization activity at a glance."}</p>
          </div>
          <Button type="primary" href="/workspaces">Browse workspaces <ArrowRightOutlined /></Button>
          </div>
      {error ? <Alert type="error" showIcon title="Could not load organizations" description={error.message} action={<Button onClick={refresh}>Retry</Button>} /> : isPending || (organization && query.isPending) ? <Skeleton active /> : !organization ? (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Create an organization to start">
          <Button type="primary" href="/settings">Manage organizations</Button>
          </Empty>
      ) : query.error ? <Alert type="error" showIcon title="Could not load workspace overview" description={query.error.message} action={<Button onClick={() => { void query.refetch(); }}>Retry</Button>} /> : <>
        <div className={styles.metrics}>{metrics.map((metric) => <Card key={metric.label} className={styles.metricCard}><span className={styles.metricIcon}>{metric.icon}</span><strong>{metric.value}</strong><span>{metric.label}</span></Card>)}</div>
        <div><div className={styles.subheading}><div><span className={styles.eyebrow}>YOUR SPACE</span><h2>Recent workspaces</h2></div><Link href="/workspaces">View directory <ArrowRightOutlined /></Link></div>
          {workspaces.length ? <div className={styles.grid}>{[...workspaces].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 6).map((item) => <WorkspaceCard key={item.id} workspace={item} />)}</div> : <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No workspaces yet"><Button href="/workspaces">Open directory</Button></Empty>}
        </div>
      </>}
    </section>
  );
}
