"use client";

import { UploadOutlined } from "@ant-design/icons";
import { useForm } from "@tanstack/react-form";
import { Alert, App, Avatar, Flex, Input, Typography, Upload } from "antd";
import type { RcFile } from "antd/es/upload";
import { useEffect, useState } from "react";
import { AppButton, AppCard, LoadingSkeleton } from "@/components/ui";
import {
  useMe,
  useUpdateMeMutation,
  useUpdatePasswordMutation,
} from "@/features/auth/hooks/use-auth";
import {
  type UpdatePasswordFormValues,
  type UpdateProfileFormValues,
  updatePasswordSchema,
  updateProfileSchema,
} from "@/features/auth/schemas/auth.schema";
import { parseApiError } from "@/lib/api/client";
import { orbitflowSpacing } from "@/theme/tokens";

const { Text, Title } = Typography;

export function ProfileSecuritySettings() {
  const { message } = App.useApp();
  const meQuery = useMe();
  const updateMeMutation = useUpdateMeMutation();
  const updatePasswordMutation = useUpdatePasswordMutation();

  const [profileError, setProfileError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  const user = meQuery.data;

  const profileDefaults: UpdateProfileFormValues = {
    name: user?.name ?? "",
  };

  const profileForm = useForm({
    defaultValues: profileDefaults,
    validators: {
      onSubmit: updateProfileSchema,
    },
    onSubmit: async ({ value }) => {
      setProfileError(null);
      try {
        if (avatarFile) {
          const formData = new FormData();
          formData.append("name", value.name.trim());
          formData.append("avatar", avatarFile);
          await updateMeMutation.mutateAsync(formData);
        } else {
          await updateMeMutation.mutateAsync({ name: value.name.trim() });
        }
        setAvatarFile(null);
        message.success("Profile updated");
      } catch (error) {
        setProfileError(parseApiError(error).message);
      }
    },
  });

  const passwordDefaults: UpdatePasswordFormValues = {
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  };

  const passwordForm = useForm({
    defaultValues: passwordDefaults,
    validators: {
      onSubmit: updatePasswordSchema,
    },
    onSubmit: async ({ value }) => {
      setPasswordError(null);
      try {
        await updatePasswordMutation.mutateAsync({
          oldPassword: value.oldPassword,
          newPassword: value.newPassword,
          confirmPassword: value.confirmPassword,
        });
        passwordForm.reset();
        message.success("Password updated successfully");
      } catch (error) {
        setPasswordError(parseApiError(error).message);
      }
    },
  });

  useEffect(() => {
    if (user) {
      profileForm.setFieldValue("name", user.name ?? "");
      setAvatarPreview(user.avatar ?? user.avatarUrl ?? null);
    }
  }, [user, profileForm]);

  const handleBeforeUpload = (file: RcFile) => {
    if (file.size > 2 * 1024 * 1024) {
      message.error("Avatar must be smaller than 2MB");
      return Upload.LIST_IGNORE;
    }
    setAvatarFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      setAvatarPreview(typeof reader.result === "string" ? reader.result : null);
    };
    reader.readAsDataURL(file);
    return false;
  };

  if (meQuery.isLoading) {
    return <LoadingSkeleton variant="card" count={2} />;
  }

  return (
    <Flex vertical gap={orbitflowSpacing.gutterLg} style={{ maxWidth: 640 }}>
      <AppCard padding="xl">
        <Flex vertical gap={orbitflowSpacing.gutterMd}>
          <Title level={4} style={{ margin: 0, color: "var(--of-on-surface)" }}>
            Personal Profile
          </Title>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              void profileForm.handleSubmit();
            }}
            noValidate
          >
            <Flex vertical gap={orbitflowSpacing.gutterMd}>
              {profileError && (
                <Alert
                  type="error"
                  showIcon
                  title={profileError}
                  closable
                  onClose={() => setProfileError(null)}
                />
              )}

              <Flex align="center" gap={orbitflowSpacing.gutterMd}>
                <Avatar
                  src={avatarPreview ?? undefined}
                  size={56}
                  style={{
                    backgroundColor: "var(--of-internal-bg)",
                    color: "var(--of-internal-fg)",
                    fontWeight: 600,
                  }}
                >
                  {(user?.name ?? user?.email ?? "U").slice(0, 2).toUpperCase()}
                </Avatar>
                <Upload
                  accept="image/png,image/jpeg,image/webp"
                  showUploadList={false}
                  beforeUpload={handleBeforeUpload}
                >
                  <AppButton variant="secondary" icon={<UploadOutlined />}>
                    Change Avatar
                  </AppButton>
                </Upload>
              </Flex>

              <Flex vertical gap={4}>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: 500,
                    color: "var(--of-on-surface)",
                  }}
                >
                  Email Address
                </Text>
                <Input size="large" value={user?.email ?? ""} disabled />
              </Flex>

              <profileForm.Field name="name">
                {(field) => (
                  <Flex vertical gap={4}>
                    <label
                      htmlFor="profile-name"
                      style={{
                        fontSize: 14,
                        fontWeight: 500,
                        color: "var(--of-on-surface)",
                      }}
                    >
                      Full Name
                    </label>
                    <Input
                      id="profile-name"
                      size="large"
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
              </profileForm.Field>

              <Flex justify="end">
                <profileForm.Subscribe selector={(s) => [s.isSubmitting] as const}>
                  {([isSubmitting]) => (
                    <AppButton
                      variant="primary"
                      htmlType="submit"
                      loading={isSubmitting || updateMeMutation.isPending}
                    >
                      Save Profile
                    </AppButton>
                  )}
                </profileForm.Subscribe>
              </Flex>
            </Flex>
          </form>
        </Flex>
      </AppCard>

      <AppCard padding="xl">
        <Flex vertical gap={orbitflowSpacing.gutterMd}>
          <Title level={4} style={{ margin: 0, color: "var(--of-on-surface)" }}>
            Change Password
          </Title>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              void passwordForm.handleSubmit();
            }}
            noValidate
          >
            <Flex vertical gap={orbitflowSpacing.gutterMd}>
              {passwordError && (
                <Alert
                  type="error"
                  showIcon
                  title={passwordError}
                  closable
                  onClose={() => setPasswordError(null)}
                />
              )}

              <passwordForm.Field name="oldPassword">
                {(field) => (
                  <Flex vertical gap={4}>
                    <label
                      htmlFor="old-password"
                      style={{
                        fontSize: 14,
                        fontWeight: 500,
                        color: "var(--of-on-surface)",
                      }}
                    >
                      Current Password
                    </label>
                    <Input.Password
                      id="old-password"
                      size="large"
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
              </passwordForm.Field>

              <passwordForm.Field name="newPassword">
                {(field) => (
                  <Flex vertical gap={4}>
                    <label
                      htmlFor="new-password"
                      style={{
                        fontSize: 14,
                        fontWeight: 500,
                        color: "var(--of-on-surface)",
                      }}
                    >
                      New Password
                    </label>
                    <Input.Password
                      id="new-password"
                      size="large"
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
              </passwordForm.Field>

              <passwordForm.Field name="confirmPassword">
                {(field) => (
                  <Flex vertical gap={4}>
                    <label
                      htmlFor="confirm-new-password"
                      style={{
                        fontSize: 14,
                        fontWeight: 500,
                        color: "var(--of-on-surface)",
                      }}
                    >
                      Confirm New Password
                    </label>
                    <Input.Password
                      id="confirm-new-password"
                      size="large"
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
              </passwordForm.Field>

              <Flex justify="end">
                <passwordForm.Subscribe selector={(s) => [s.isSubmitting] as const}>
                  {([isSubmitting]) => (
                    <AppButton
                      variant="primary"
                      htmlType="submit"
                      loading={isSubmitting || updatePasswordMutation.isPending}
                    >
                      Update Password
                    </AppButton>
                  )}
                </passwordForm.Subscribe>
              </Flex>
            </Flex>
          </form>
        </Flex>
      </AppCard>
    </Flex>
  );
}
