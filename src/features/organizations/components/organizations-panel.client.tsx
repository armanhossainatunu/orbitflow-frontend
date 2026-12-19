"use client";

import { ApartmentOutlined, EditOutlined, PlusOutlined, TeamOutlined } from "@ant-design/icons";
import { useForm } from "@tanstack/react-form";
import { Alert, Avatar, Button, Card, Empty, Input, List, Modal, Skeleton, Tag, Typography } from "antd";
import { useState } from "react";
import { useOrganizationScope } from "@/components/layout/organization-scope.client";
import { useCreateOrganization, useOrganizationMembers, useUpdateOrganization } from "../hooks/use-organizations";
import { organizationSchema } from "../schemas/organization.schema";
import type { OrganizationWithRole } from "../types/organizations.types";
import styles from "./organizations.module.css";

function OrganizationEditor({ initial, onSave, onCancel }: {
  initial?: OrganizationWithRole;
  onSave: (value: { name: string; description: string | null }) => Promise<void>;
  onCancel: () => void;
}) {
  const [error, setError] = useState("");
  const form = useForm({
    defaultValues: { name: initial?.name ?? "", description: initial?.description ?? "" },
    validators: { onSubmit: organizationSchema },
    onSubmit: async ({ value }) => {
      setError("");
      try {
        const parsed = organizationSchema.parse(value);
        await onSave({ name: parsed.name, description: parsed.description || null });
      } catch (cause) {
        setError(cause instanceof Error ? cause.message : "Could not save the organization.");
      }
    },
  });
  return (
    <form onSubmit={(event) => { event.preventDefault(); event.stopPropagation(); void form.handleSubmit(); }} className={styles.form}>
      {error && <Alert type="error" showIcon title={error} />}
      <form.Field name="name">{(field) => (
        <label htmlFor="organization-name" className={styles.field}>Organization name
          <Input id="organization-name" value={field.state.value} onBlur={field.handleBlur} onChange={(event) => field.handleChange(event.target.value)} placeholder="e.g. Northstar Studio" maxLength={120} />
          {field.state.meta.errors.length > 0 && <Typography.Text type="danger" className={styles.error}>Enter a name of 2 to 120 characters.</Typography.Text>}
        </label>
      )}</form.Field>
      <form.Field name="description">{(field) => (
        <label htmlFor="organization-description" className={styles.field}>Description
          <Input.TextArea id="organization-description" value={field.state.value} onBlur={field.handleBlur} onChange={(event) => field.handleChange(event.target.value)} placeholder="What does this organization work on?" rows={4} maxLength={1000} />
          {field.state.meta.errors.length > 0 && <Typography.Text type="danger" className={styles.error}>Use at most 1000 characters.</Typography.Text>}
        </label>
      )}</form.Field>
      <form.Subscribe selector={(state) => state.isSubmitting}>{(submitting) => (
        <div className={styles.actions}><Button onClick={onCancel}>Cancel</Button><Button type="primary" htmlType="submit" loading={submitting}>Save organization</Button></div>
      )}</form.Subscribe>
    </form>
  );
}

export function OrganizationsPanel() {
  const { organization, organizations, isPending, error, selectOrganization, refresh } = useOrganizationScope();
  const members = useOrganizationMembers(organization?.id ?? "");
  const create = useCreateOrganization();
  const update = useUpdateOrganization();
  const [editor, setEditor] = useState<"create" | OrganizationWithRole | null>(null);
  const editing = editor && editor !== "create" ? editor : undefined;

  async function save(value: { name: string; description: string | null }) {
    if (editing) await update.mutateAsync({ organizationId: editing.id, input: value });
    else {
      const result = await create.mutateAsync(value);
      selectOrganization(result.id);
    }
    setEditor(null);
  }

  return (
    <section className={styles.page}>
      <div className={styles.heading}><div><span className={styles.eyebrow}>CONSOLE SETTINGS</span><Typography.Title level={2}>Organizations</Typography.Title><Typography.Text type="secondary">Manage the organizations that group your workspaces.</Typography.Text></div><Button type="primary" icon={<PlusOutlined />} onClick={() => setEditor("create")}>New organization</Button></div>
      {error && <Alert type="error" showIcon title="Could not load organizations" description={error.message} action={<Button onClick={refresh}>Retry</Button>} />}
      <div className={styles.columns}>
        <Card title="Your organizations" className={styles.card}>
          {isPending ? <Skeleton active paragraph={{ rows: 3 }} /> : error && organizations.length === 0 ? null : organizations.length === 0 ? <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No organizations yet" /> : (
            <div className={styles.list}>
              {organizations.map((org) => (
                <div key={org.id} className={`${styles.orgRow} ${organization?.id === org.id ? styles.selected : ""}`}>
                  <button type="button" className={styles.orgSelect} onClick={() => selectOrganization(org.id)} aria-pressed={organization?.id === org.id}>
                    <Avatar shape="square" icon={<ApartmentOutlined />} className={styles.avatar} />
                    <span><strong>{org.name}</strong><small>{org.description || "Organization workspace"}</small></span>
                  </button>
                  <Button type="text" icon={<EditOutlined />} aria-label={`Edit ${org.name}`} onClick={() => setEditor(org)} />
                </div>
              ))}
            </div>
          )}
        </Card>
        <Card title={<span><TeamOutlined /> Organization members</span>} className={styles.card}>
          {!organization ? <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Select an organization" /> : members.isPending ? <Skeleton active paragraph={{ rows: 3 }} /> : members.error ? <Alert type="error" showIcon title="Could not load members" description={members.error.message} action={<Button onClick={() => { void members.refetch(); }}>Retry</Button>} /> : (
            <List dataSource={members.data ?? []} locale={{ emptyText: "No members to display" }} renderItem={(member) => (
              <List.Item key={member.userId}>
                <List.Item.Meta avatar={<Avatar>{(member.user?.name ?? member.userId).charAt(0).toUpperCase()}</Avatar>} title={member.user?.name ?? member.userId} description={member.user?.email ?? member.status} />
                <Tag>{member.role.replaceAll("_", " ")}</Tag>
              </List.Item>
            )} />
          )}
        </Card>
      </div>
      <Modal title={editing ? "Edit organization" : "New organization"} open={Boolean(editor)} footer={null} onCancel={() => setEditor(null)} destroyOnHidden>
        {editor && <OrganizationEditor key={editing?.id ?? "new"} initial={editing} onSave={save} onCancel={() => setEditor(null)} />}
      </Modal>
    </section>
  );
}
