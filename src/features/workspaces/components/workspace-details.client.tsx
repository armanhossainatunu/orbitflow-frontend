"use client";

import { ArrowLeftOutlined, EditOutlined, TeamOutlined } from "@ant-design/icons";
import { Alert, Avatar, Button, Card, Empty, List, Skeleton, Tag } from "antd";
import Link from "next/link";
import { useState } from "react";
import { useWorkspace, useWorkspaceClients, useWorkspaceMembers } from "../hooks/use-workspaces";
import { WorkspaceEditorModal } from "./workspace-editor.client";
import styles from "./workspaces.module.css";

export function WorkspaceDetails({ workspaceId }: { workspaceId: string }) {
  const workspace = useWorkspace(workspaceId);
  const members = useWorkspaceMembers(workspaceId);
  const clients = useWorkspaceClients(workspaceId);
  const [editing, setEditing] = useState(false);
  if (workspace.isPending) return <Skeleton active />;
  if (workspace.error || !workspace.data) return <Alert type="error" showIcon title="Could not load workspace" description={workspace.error?.message} action={<Button onClick={() => { void workspace.refetch(); }}>Retry</Button>} />;
  const item = workspace.data;
  return (
    <section className={styles.page}>
      <Link href="/workspaces" className={styles.backLink}><ArrowLeftOutlined /> Back to workspaces</Link>
      <div className={styles.heading}>
        <div><span className={styles.eyebrow}>WORKSPACE DETAILS</span><h1>{item.name}</h1><p>{item.description || "No description added yet."}</p></div>
        <Button icon={<EditOutlined />} onClick={() => setEditing(true)}>Edit workspace</Button>
      </div>
      <div className={styles.detailBanner}><span className={`${styles.typeBadge} ${item.type === "CLIENT" ? styles.clientBadge : ""}`}>{item.type === "CLIENT" ? "Client workspace" : "Internal workspace"}</span><span>Created {new Date(item.createdAt).toLocaleDateString()}</span></div>
      <div className={styles.detailGrid}>
        {[{ title: "Members", query: members }, { title: "Clients", query: clients }].map(({ title, query }) => (
          <Card key={title} title={<span><TeamOutlined /> {title}</span>} className={styles.detailCard}>
            {query.isPending ? <Skeleton active paragraph={{ rows: 2 }} /> : query.error ? <Alert type="error" showIcon title={`Could not load ${title.toLowerCase()}`} description={query.error.message} /> : (
              <List dataSource={query.data ?? []} locale={{ emptyText: <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={`No ${title.toLowerCase()} to display`} /> }} renderItem={(entry) => (
                <List.Item key={entry.userId}><List.Item.Meta avatar={<Avatar>{(entry.user?.name ?? entry.userId).charAt(0).toUpperCase()}</Avatar>} title={entry.user?.name ?? entry.userId} description={entry.user?.email} /><Tag>{title === "Members" ? "Member" : "Client"}</Tag></List.Item>
              )} />
            )}
          </Card>
        ))}
      </div>
      <WorkspaceEditorModal organizationId={item.organizationId} workspace={item} open={editing} onClose={() => setEditing(false)} />
    </section>
  );
}
