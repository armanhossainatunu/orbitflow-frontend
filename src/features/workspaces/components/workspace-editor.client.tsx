"use client";

import { useForm } from "@tanstack/react-form";
import { Alert, Button, Input, InputNumber, Modal, Select, Typography } from "antd";
import { useState } from "react";
import { useCreateWorkspace, useUpdateWorkspace } from "../hooks/use-workspaces";
import { type WorkspaceFormValues, workspaceSchema } from "../schemas/workspace.schema";
import type { Workspace, WorkspaceType } from "../types/workspaces.types";
import styles from "./workspaces.module.css";

function WorkspaceForm({ workspace, onSave, onCancel }: {
  workspace?: Workspace;
  onSave: (values: WorkspaceFormValues) => Promise<void>;
  onCancel: () => void;
}) {
  const [error, setError] = useState("");
  const hours = workspace?.settings?.monthlyRetainerHours;
  const form = useForm({
    defaultValues: {
      name: workspace?.name ?? "", description: workspace?.description ?? "",
      type: (workspace?.type ?? "INTERNAL") as WorkspaceType,
      monthlyRetainerHours: typeof hours === "number" ? hours : 0,
    },
    validators: { onSubmit: workspaceSchema },
    onSubmit: async ({ value }) => {
      setError("");
      try { await onSave(workspaceSchema.parse(value)); }
      catch (cause) { setError(cause instanceof Error ? cause.message : "Could not save workspace."); }
    },
  });
  return (
    <form className={styles.form} onSubmit={(event) => { event.preventDefault(); event.stopPropagation(); void form.handleSubmit(); }}>
      {error && <Alert type="error" showIcon title={error} />}
      <form.Field name="name">{(field) => (
        <label className={styles.field}>Workspace name
          <Input value={field.state.value} onBlur={field.handleBlur} onChange={(event) => field.handleChange(event.target.value)} placeholder="e.g. Product delivery" maxLength={120} />
          {field.state.meta.errors.length > 0 && <Typography.Text type="danger" className={styles.fieldError}>Enter a name of 2 to 120 characters.</Typography.Text>}
        </label>
      )}</form.Field>
      <form.Field name="type">{(field) => (
        <label className={styles.field}>Workspace type
          <Select<WorkspaceType> value={field.state.value} disabled={Boolean(workspace)} onChange={field.handleChange} options={[{ value: "INTERNAL", label: "Internal" }, { value: "CLIENT", label: "Client" }]} />
        </label>
      )}</form.Field>
      <form.Subscribe selector={(state) => state.values.type}>{(type) => type === "CLIENT" && (
        <form.Field name="monthlyRetainerHours">{(field) => (
          <label className={styles.field}>Monthly retainer hours
            <InputNumber min={0} max={10000} value={field.state.value} onChange={(value) => field.handleChange(value ?? 0)} />
            {field.state.meta.errors.length > 0 && <Typography.Text type="danger" className={styles.fieldError}>Enter a value greater than zero.</Typography.Text>}
          </label>
        )}</form.Field>
      )}</form.Subscribe>
      <form.Field name="description">{(field) => (
        <label className={styles.field}>Description
          <Input.TextArea value={field.state.value} onBlur={field.handleBlur} onChange={(event) => field.handleChange(event.target.value)} rows={3} maxLength={1000} placeholder="Describe the purpose of this workspace" />
        </label>
      )}</form.Field>
      <form.Subscribe selector={(state) => state.isSubmitting}>{(submitting) => (
        <div className={styles.formActions}><Button onClick={onCancel}>Cancel</Button><Button type="primary" htmlType="submit" loading={submitting}>Save workspace</Button></div>
      )}</form.Subscribe>
    </form>
  );
}

export function WorkspaceEditorModal({ organizationId, workspace, open, onClose }: {
  organizationId: string;
  workspace?: Workspace;
  open: boolean;
  onClose: () => void;
}) {
  const create = useCreateWorkspace();
  const update = useUpdateWorkspace();
  async function save(values: WorkspaceFormValues) {
    const base = { name: values.name, description: values.description || null };
    if (workspace) {
      await update.mutateAsync({ workspaceId: workspace.id, input: { ...base, ...(values.type === "CLIENT" ? { monthlyRetainerHours: values.monthlyRetainerHours } : {}) } });
    } else if (values.type === "CLIENT") {
      await create.mutateAsync({ ...base, organizationId, type: "CLIENT", monthlyRetainerHours: values.monthlyRetainerHours });
    } else {
      await create.mutateAsync({ ...base, organizationId, type: "INTERNAL" });
    }
    onClose();
  }
  return (
    <Modal title={workspace ? "Edit workspace" : "New workspace"} open={open} footer={null} onCancel={onClose} destroyOnHidden>
      {open && <WorkspaceForm key={workspace?.id ?? "new"} workspace={workspace} onSave={save} onCancel={onClose} />}
    </Modal>
  );
}
