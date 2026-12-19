"use client";

import { ApartmentOutlined, ArrowRightOutlined, EditOutlined, TeamOutlined } from "@ant-design/icons";
import { Button } from "antd";
import Link from "next/link";
import type { Workspace } from "../types/workspaces.types";
import styles from "./workspaces.module.css";

export function WorkspaceCard({ workspace, onEdit }: { workspace: Workspace; onEdit?: () => void }) {
  return (
    <article className={styles.workspaceCard}>
      <div className={styles.cardTop}>
        <span className={`${styles.workspaceIcon} ${workspace.type === "CLIENT" ? styles.clientIcon : ""}`}>
          {workspace.type === "CLIENT" ? <TeamOutlined /> : <ApartmentOutlined />}
        </span>
        <span className={`${styles.typeBadge} ${workspace.type === "CLIENT" ? styles.clientBadge : ""}`}>{workspace.type === "CLIENT" ? "Client" : "Internal"}</span>
        {onEdit && <Button type="text" icon={<EditOutlined />} aria-label={`Edit ${workspace.name}`} onClick={onEdit} />}
      </div>
      <Link className={styles.cardLink} href={`/workspaces/${encodeURIComponent(workspace.id)}`}>
        <h3>{workspace.name}</h3>
        <p>{workspace.description || "No description added yet."}</p>
        <span className={styles.cardFooter}>Open workspace <ArrowRightOutlined /></span>
      </Link>
    </article>
  );
}
