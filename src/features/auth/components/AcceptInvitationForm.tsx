"use client";

import { TeamOutlined } from "@ant-design/icons";
import { useForm } from "@tanstack/react-form";
import { Alert, App, Flex, Input, Skeleton, Typography } from "antd";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AppButton, StatusBadge } from "@/components/ui";
import { parseApiError } from "@/lib/api/client";
import { setActiveOrgId, useAppDispatch } from "@/store";
import { orbitflowRadius, orbitflowSpacing } from "@/theme/tokens";
import {
  useAcceptInvitationMutation,
  useVerifyInvitationQuery,
} from "../hooks/use-auth";
import {
  type AcceptInvitationFormValues,
  acceptInvitationSchema,
} from "../schemas/auth.schema";
import { AuthCardLayout } from "./AuthCardLayout";
import { AuthFormField } from "./AuthFormField";
import { PasswordStrengthMeter } from "./PasswordStrengthMeter";

const { Text } = Typography;

interface AcceptInvitationFormProps {
  token?: string;
  email?: string;
  organizationName?: string;
}

export function AcceptInvitationForm({
  token,
  email: initialEmail,
  organizationName: initialOrgName,
}: AcceptInvitationFormProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { message } = App.useApp();
  const [serverError, setServerError] = useState<string | null>(null);

  const verifyQuery = useVerifyInvitationQuery(token);
  const acceptMutation = useAcceptInvitationMutation();

  const invitation = verifyQuery.data;
  const resolvedEmail = invitation?.email ?? initialEmail;
  const resolvedOrgName = invitation?.organization?.name ?? initialOrgName;
  const accountExists = invitation?.accountExists ?? false;

  const defaultValues: AcceptInvitationFormValues = {
    fullName: "",
    password: "",
    confirmPassword: "",
  };

  const form = useForm({
    defaultValues,
    validators: {
      onSubmit: acceptInvitationSchema,
    },
    onSubmit: async ({ value }) => {
      if (!token) {
        setServerError(
          "Invitation token is missing or invalid. Please use the link from your invitation email.",
        );
        return;
      }

      setServerError(null);
      try {
        const res = await acceptMutation.mutateAsync({
          token,
          name: value.fullName.trim(),
          password: value.password,
        });
        const orgId = res?.data?.organization?.id ?? invitation?.organizationId;
        if (orgId) {
          dispatch(setActiveOrgId(orgId));
        }
        message.success("Invitation accepted! Welcome to OrbitFlow.");
        router.push("/dashboard");
      } catch (error) {
        setServerError(parseApiError(error).message);
      }
    },
  });

  const handleExistingAccountAccept = async () => {
    if (!token) {
      setServerError("Invitation token is missing or invalid.");
      return;
    }

    setServerError(null);
    try {
      const res = await acceptMutation.mutateAsync({ token });
      const orgId = res?.data?.organization?.id ?? invitation?.organizationId;
      if (orgId) {
        dispatch(setActiveOrgId(orgId));
      }
      message.success("Invitation accepted! Welcome to OrbitFlow.");
      router.push("/dashboard");
    } catch (error) {
      setServerError(parseApiError(error).message);
    }
  };

  const subtitle = resolvedOrgName
    ? accountExists
      ? `You've been invited to join ${resolvedOrgName}.`
      : `Complete your profile to join ${resolvedOrgName}.`
    : "Accept your workspace invitation on OrbitFlow.";

  const verifyError = verifyQuery.error
    ? parseApiError(verifyQuery.error).message
    : null;

  return (
    <AuthCardLayout
      title="Accept workspace invitation"
      subtitle={subtitle}
      icon={<TeamOutlined />}
      iconVariant="tinted"
      showBackToLogin
    >
      <Flex vertical gap={orbitflowSpacing.gutterMd}>
        {!token && (
          <Alert
            type="warning"
            showIcon
            title="Invitation token was not found in the URL."
          />
        )}

        {verifyError && (
          <Alert type="error" showIcon title={verifyError} />
        )}

        {serverError && (
          <Alert
            type="error"
            showIcon
            title={serverError}
            closable
            onClose={() => setServerError(null)}
          />
        )}

        {verifyQuery.isLoading ? (
          <Flex vertical gap={orbitflowSpacing.gutterSm}>
            <Skeleton active paragraph={{ rows: 3 }} />
          </Flex>
        ) : accountExists && invitation ? (
          <Flex vertical gap={orbitflowSpacing.gutterMd}>
            <div
              style={{
                padding: orbitflowSpacing.gutterMd,
                borderRadius: orbitflowRadius.md,
                backgroundColor: "var(--of-surface)",
                border: "1px solid var(--of-border)",
                display: "flex",
                flexDirection: "column",
                gap: orbitflowSpacing.gutterSm,
              }}
            >
              <Flex justify="space-between" align="center">
                <Text style={{ fontSize: 13, color: "var(--of-on-surface-muted)" }}>
                  Organization
                </Text>
                <Text style={{ fontSize: 14, fontWeight: 600, color: "var(--of-on-surface)" }}>
                  {invitation.organization.name}
                </Text>
              </Flex>
              <Flex justify="space-between" align="center">
                <Text style={{ fontSize: 13, color: "var(--of-on-surface-muted)" }}>
                  Email
                </Text>
                <Text style={{ fontSize: 14, color: "var(--of-on-surface)" }}>
                  {invitation.email}
                </Text>
              </Flex>
              <Flex justify="space-between" align="center">
                <Text style={{ fontSize: 13, color: "var(--of-on-surface-muted)" }}>
                  Assigned Role
                </Text>
                <StatusBadge status="INTERNAL" label={invitation.role} />
              </Flex>
              {invitation.workspace && (
                <Flex justify="space-between" align="center">
                  <Text style={{ fontSize: 13, color: "var(--of-on-surface-muted)" }}>
                    Workspace
                  </Text>
                  <Text style={{ fontSize: 14, color: "var(--of-on-surface)" }}>
                    {invitation.workspace.name}
                  </Text>
                </Flex>
              )}
            </div>

            <AppButton
              variant="primary"
              size="large"
              block
              loading={acceptMutation.isPending}
              disabled={!token || Boolean(verifyError)}
              onClick={() => void handleExistingAccountAccept()}
              style={{
                height: 40,
                borderRadius: orbitflowRadius.sm,
              }}
            >
              Accept Invitation &amp; Join
            </AppButton>
          </Flex>
        ) : (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              event.stopPropagation();
              void form.handleSubmit();
            }}
            noValidate
          >
            <Flex vertical gap={orbitflowSpacing.gutterMd}>
              {resolvedEmail && (
                <AuthFormField label="Invited Email" htmlFor="invited-email">
                  <Input
                    id="invited-email"
                    size="large"
                    value={resolvedEmail}
                    disabled
                  />
                </AuthFormField>
              )}

              <form.Field name="fullName">
                {(field) => (
                  <AuthFormField
                    label="Full Name"
                    htmlFor={field.name}
                    errors={field.state.meta.errors}
                  >
                    <Input
                      id={field.name}
                      size="large"
                      autoComplete="name"
                      placeholder="Alex Rivera"
                      value={field.state.value}
                      onChange={(event) =>
                        field.handleChange(event.target.value)
                      }
                      onBlur={field.handleBlur}
                      status={
                        field.state.meta.errors.length > 0 ? "error" : undefined
                      }
                    />
                  </AuthFormField>
                )}
              </form.Field>

              <form.Field name="password">
                {(field) => (
                  <AuthFormField
                    label="Password"
                    htmlFor={field.name}
                    errors={field.state.meta.errors}
                    extra={
                      <PasswordStrengthMeter
                        password={field.state.value}
                        helperText="Use 8+ chars with upper, lower, number & symbol"
                      />
                    }
                  >
                    <Input.Password
                      id={field.name}
                      size="large"
                      autoComplete="new-password"
                      placeholder="Create a password"
                      value={field.state.value}
                      onChange={(event) =>
                        field.handleChange(event.target.value)
                      }
                      onBlur={field.handleBlur}
                      status={
                        field.state.meta.errors.length > 0 ? "error" : undefined
                      }
                    />
                  </AuthFormField>
                )}
              </form.Field>

              <form.Field name="confirmPassword">
                {(field) => (
                  <AuthFormField
                    label="Confirm Password"
                    htmlFor={field.name}
                    errors={field.state.meta.errors}
                  >
                    <Input.Password
                      id={field.name}
                      size="large"
                      autoComplete="new-password"
                      placeholder="Re-enter your password"
                      value={field.state.value}
                      onChange={(event) =>
                        field.handleChange(event.target.value)
                      }
                      onBlur={field.handleBlur}
                      status={
                        field.state.meta.errors.length > 0 ? "error" : undefined
                      }
                    />
                  </AuthFormField>
                )}
              </form.Field>

              <form.Subscribe
                selector={(state) => [state.isSubmitting] as const}
              >
                {([isSubmitting]) => (
                  <AppButton
                    variant="primary"
                    htmlType="submit"
                    size="large"
                    block
                    disabled={!token || Boolean(verifyError)}
                    loading={isSubmitting || acceptMutation.isPending}
                    style={{
                      height: 40,
                      marginTop: orbitflowSpacing.gutterXs,
                      borderRadius: orbitflowRadius.sm,
                    }}
                  >
                    Accept Invitation
                  </AppButton>
                )}
              </form.Subscribe>
            </Flex>
          </form>
        )}
      </Flex>
    </AuthCardLayout>
  );
}
