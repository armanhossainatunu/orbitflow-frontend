"use client";

import { LockOutlined, MailOutlined } from "@ant-design/icons";
import { useForm } from "@tanstack/react-form";
import { Alert, App, Button, Input, Typography } from "antd";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ApiClientError } from "@/lib/api/client";
import { useLogin } from "../hooks/use-auth";
import { loginSchema } from "../schemas/auth.schema";
import styles from "./auth.module.css";

export function LoginForm() {
  const { message } = App.useApp();
  const router = useRouter();
  const login = useLogin();
  const [error, setError] = useState("");
  const form = useForm({
    defaultValues: { email: "", password: "" },
    validators: { onSubmit: loginSchema },
    onSubmit: async ({ value }) => {
      setError("");
      try {
        const parsed = loginSchema.parse(value);
        await login.mutateAsync(parsed);
        message.success("Login successful.");
        router.replace("/dashboard");
      } catch (cause) {
        if (cause instanceof ApiClientError) {
          const fieldErrors = cause.payload?.errors
            ?.map(({ field, message }) =>
              field ? `${field}: ${message}` : message,
            )
            .join(" ");
          setError(
            fieldErrors ? `${cause.message} ${fieldErrors}` : cause.message,
          );
        } else {
          setError(
            cause instanceof Error ? cause.message : "Could not sign in.",
          );
        }
      }
    },
  });

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        void form.handleSubmit();
      }}
      className={styles.form}
    >
      {error && <Alert type="error" showIcon title={error} />}
      <form.Field name="email">
        {(field) => (
          <label htmlFor="login-email" className={styles.field}>
            Email address
            <Input
              id="login-email"
              size="large"
              prefix={<MailOutlined />}
              type="email"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
            />
            {field.state.meta.errors.length > 0 && (
              <Typography.Text type="danger" className={styles.error}>
                Enter a valid email address.
              </Typography.Text>
            )}
          </label>
        )}
      </form.Field>
      <form.Field name="password">
        {(field) => (
          <label htmlFor="login-password" className={styles.field}>
            Password
            <Input.Password
              id="login-password"
              size="large"
              prefix={<LockOutlined />}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
              placeholder="Enter your password"
              autoComplete="current-password"
            />
            {field.state.meta.errors.length > 0 && (
              <Typography.Text type="danger" className={styles.error}>
                Enter your password.
              </Typography.Text>
            )}
          </label>
        )}
      </form.Field>
      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(submitting) => (
          <Button
            type="primary"
            size="large"
            htmlType="submit"
            loading={submitting || login.isPending}
            block
          >
            Sign in
          </Button>
        )}
      </form.Subscribe>
      <Typography.Text className={styles.switchLink}>
        New to OrbitFlow? <Link href="/register">Create an account</Link>
      </Typography.Text>
    </form>
  );
}
