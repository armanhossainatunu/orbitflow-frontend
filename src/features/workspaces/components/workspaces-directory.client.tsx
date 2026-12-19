"use client";

import { AppstoreOutlined, PlusOutlined, SearchOutlined } from "@ant-design/icons";
import { Alert, Button, Empty, Input, Segmented, Skeleton } from "antd";
import { useState } from "react";
import { useOrganizationScope } from "@/components/layout/organization-scope.client";
import { useWorkspaces } from "../hooks/use-workspaces";
import type { Workspace, WorkspaceType } from "../types/workspaces.types";
import { WorkspaceCard } from "./workspace-card";
import { WorkspaceEditorModal } from "./workspace-editor.client";
import styles from "./workspaces.module.css";

export function WorkspacesDirectory() {
  const { organization, isPending: orgPending, error: orgError, refresh } = useOrganizationScope();
  const query = useWorkspaces({ organizationId: organization?.id ?? "" });
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"ALL" | WorkspaceType>("ALL");
  const [editor, setEditor] = useState<"create" | Workspace | null>(null);
  const visible = (query.data ?? []).filter((item) =>
    (filter === "ALL" || item.type === filter) && `${item.name} ${item.description ?? ""}`.toLowerCase().includes(search.trim().toLowerCase()),
  );
  return (
    <section className={styles.page}>
      <div className={styles.heading}>
        <div><span className={styles.eyebrow}>WORKSPACE DIRECTORY</span><h1>Workspaces</h1><p>Organize internal work and client collaborations in one place.</p></div>
        <Button type="primary" icon={<PlusOutlined />} disabled={!organization} onClick={() => setEditor("create")}>New workspace</Button>
      </div>
      {orgError ? <Alert type="error" showIcon title="Could not load organizations" action={<Button onClick={refresh}>Retry</Button>} /> : orgPending ? <Skeleton active /> : !organization ? (
        <Empty image={<AppstoreOutlined className={styles.emptyIcon} />} description="Create an organization to get started"><Button type="primary" href="/settings">Manage organizations</Button></Empty>
      ) : <>
        <div className={styles.toolbar}>
          <Input aria-label="Search workspaces" prefix={<SearchOutlined />} placeholder="Search workspaces" value={search} onChange={(event) => setSearch(event.target.value)} allowClear className={styles.search} />
          <Segmented value={filter} onChange={(value) => setFilter(value as "ALL" | WorkspaceType)} options={[{ label: "All", value: "ALL" }, { label: "Internal", value: "INTERNAL" }, { label: "Client", value: "CLIENT" }]} />
        </div>
        {query.isPending ? <Skeleton active /> : query.error ? <Alert type="error" showIcon title="Could not load workspaces" description={query.error.message} action={<Button onClick={() => { void query.refetch(); }}>Retry</Button>} /> : visible.length ? (
          <div className={styles.grid}>{visible.map((workspace) => <WorkspaceCard key={workspace.id} workspace={workspace} onEdit={() => setEditor(workspace)} />)}</div>
        ) : <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={search || filter !== "ALL" ? "No matching workspaces" : "No workspaces yet"} />}
      </>}
      <WorkspaceEditorModal organizationId={organization?.id ?? ""} workspace={editor && editor !== "create" ? editor : undefined} open={Boolean(editor)} onClose={() => setEditor(null)} />
    </section>
  );
}
