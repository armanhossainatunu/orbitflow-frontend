"use client";

import { useForm } from "@tanstack/react-form";
import { Alert, App, Flex, Input, Modal, Typography } from "antd";
import { useState } from "react";
import { AppButton } from "@/components/ui";
import { parseApiError } from "@/lib/api/client";
import { setActiveOrgId, useAppDispatch } from "@/store";
import { orbitflowSpacing } from "@/theme/tokens";
import { persistActiveOrgId } from "../api/organizations.api";
import { useCreateOrganizationMutation } from "../hooks/use-organizations";
import {
  type CreateOrganizationFormValues,
  createOrganizationSchema,
} from "../schemas/organizations.schema";

const { Text } = Typography;

interface CreateOrganizationModalProps {
  open: boolean;
  onClose: () => void;
  onCreated?: (orgId: string) => void;
}

export function CreateOrganizationModal({
  open,
  onClose,
  onCreated,
}: CreateOrganizationModalProps) {
  const dispatch = useAppDispatch();
  const { message } = App.useApp();
  const [serverError, setServerError] = useState<string | null>(null);
  const createMutation = useCreateOrganizationMutation();

  const defaultValues: CreateOrganizationFormValues = {
    name: "",
    slug: "",
    description: "",
  };

  const form = useForm({
    defaultValues,
    validators: {
      onSubmit: createOrganizationSchema,
    },
    onSubmit: async ({ value }) => {
      setServerError(null);
      try {
        const res = await createMutation.mutateAsync({
          name: value.name.trim(),
          slug: value.slug.trim() ? value.slug.trim().toLowerCase() : undefined,
          description: value.description.trim()
            ? value.description.trim()
            : null,
        });
        const newOrg = res?.data;
        if (newOrg?.id) {
          persistActiveOrgId(newOrg.id);
          dispatch(setActiveOrgId(newOrg.id));
          onCreated?.(newOrg.id);
        }
        message.success("Organization created successfully");
        form.reset();
        onClose();
      } catch (error) {
        setServerError(parseApiError(error).message);
      }
    },
  });

  return (
    <Modal
      open={open}
      onCancel={onClose}
      title="Create Organization"
      footer={null}
      centered
      destroyOnHidden
    >
      <form
        onSubmit={(event) => {
          event.preventDefault();
          event.stopPropagation();
          void form.handleSubmit();
        }}
        noValidate
      >
        <Flex
          vertical
          gap={orbitflowSpacing.gutterMd}
          style={{ marginTop: orbitflowSpacing.gutterSm }}
        >
          {serverError && (
            <Alert
              type="error"
              showIcon
              title={serverError}
              closable
              onClose={() => setServerError(null)}
            />
          )}

          <form.Field name="name">
            {(field) => (
              <Flex vertical gap={4}>
                <label
                  htmlFor="create-org-name"
                  style={{
                    fontSize: 14,
                    fontWeight: 500,
                    color: "var(--of-on-surface)",
                  }}
                >
                  Organization Name
                </label>
                <Input
                  id="create-org-name"
                  size="large"
                  placeholder="Dev Forge Studio"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                  status={
                    field.state.meta.errors.length > 0 ? "error" : undefined
                  }
                />
                {field.state.meta.errors[0] && (
                  <Text type="danger" style={{ fontSize: 12 }}>
                    {String(field.state.meta.errors[0]?.message ?? field.state.meta.errors[0])}
                  </Text>
                )}
              </Flex>
            )}
          </form.Field>

          <form.Field name="slug">
            {(field) => (
              <Flex vertical gap={4}>
                <label
                  htmlFor="create-org-slug"
                  style={{
                    fontSize: 14,
                    fontWeight: 500,
                    color: "var(--of-on-surface)",
                  }}
                >
                  Workspace URL (optional)
                </label>
                <Input
                  id="create-org-slug"
                  size="large"
                  prefix={
                    <span style={{ color: "var(--of-on-surface-muted)" }}>
                      orbitflow.app/
                    </span>
                  }
                  placeholder="dev-forge-studio"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                  status={
                    field.state.meta.errors.length > 0 ? "error" : undefined
                  }
                />
                {field.state.meta.errors[0] && (
                  <Text type="danger" style={{ fontSize: 12 }}>
                    {String(field.state.meta.errors[0]?.message ?? field.state.meta.errors[0])}
                  </Text>
                )}
              </Flex>
            )}
          </form.Field>

          <form.Field name="description">
            {(field) => (
              <Flex vertical gap={4}>
                <label
                  htmlFor="create-org-desc"
                  style={{
                    fontSize: 14,
                    fontWeight: 500,
                    color: "var(--of-on-surface)",
                  }}
                >
                  Short Description
                </label>
                <Input.TextArea
                  id="create-org-desc"
                  rows={2}
                  placeholder="Product engineering & design studio..."
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                />
              </Flex>
            )}
          </form.Field>

          <Flex
            justify="end"
            gap={orbitflowSpacing.gutterSm}
            style={{
              paddingTop: orbitflowSpacing.gutterSm,
              borderTop: "1px solid var(--of-border-subtle)",
            }}
          >
            <AppButton variant="secondary" onClick={onClose}>
              Cancel
            </AppButton>
            <form.Subscribe selector={(s) => [s.isSubmitting] as const}>
              {([isSubmitting]) => (
                <AppButton
                  variant="primary"
                  htmlType="submit"
                  loading={isSubmitting || createMutation.isPending}
                >
                  Create Organization
                </AppButton>
              )}
            </form.Subscribe>
          </Flex>
        </Flex>
      </form>
    </Modal>
  );
}
