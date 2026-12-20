"use client";

import { LockOutlined, MailOutlined, UserOutlined } from "@ant-design/icons";
import { useForm } from "@tanstack/react-form";
import { Alert, Button, Input, Typography } from "antd";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ApiClientError } from "@/lib/api/client";
import { useRegister } from "../hooks/use-auth";
import { registerSchema } from "../schemas/auth.schema";
import styles from "./auth.module.css";

export function RegisterForm() {
  const router = useRouter();
  const register = useRegister();
  const [error, setError] = useState("");
  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validators: { onSubmit: registerSchema },
    onSubmit: async ({ value }) => {
      setError("");
      try {
        const parsed = registerSchema.parse(value);
        await register.mutateAsync({
          name: parsed.name,
          email: parsed.email,
          password: parsed.password,
        });
        router.replace("/dashboard");
      } catch (cause) {
        setError(
          cause instanceof ApiClientError
            ? cause.message
            : cause instanceof Error
              ? cause.message
              : "Could not create your account.",
        );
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
      <form.Field name="name">
        {(field) => (
          <label htmlFor="register-name" className={styles.field}>
            Full name
            <Input
              id="register-name"
              size="large"
              prefix={<UserOutlined />}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
              placeholder="Alex Morgan"
              autoComplete="name"
              maxLength={100}
            />
          </label>
        )}
      </form.Field>
      <form.Field name="email">
        {(field) => (
          <label htmlFor="register-email" className={styles.field}>
            Email address
            <Input
              id="register-email"
              size="large"
              prefix={<MailOutlined />}
              type="email"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
            />
          </label>
        )}
      </form.Field>
      <form.Field name="password">
        {(field) => (
          <label htmlFor="register-password" className={styles.field}>
            Password
            <Input.Password
              id="register-password"
              size="large"
              prefix={<LockOutlined />}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
              placeholder="At least 8 characters"
              autoComplete="new-password"
            />
          </label>
        )}
      </form.Field>
      <form.Field name="confirmPassword">
        {(field) => (
          <label htmlFor="register-confirm-password" className={styles.field}>
            Confirm password
            <Input.Password
              id="register-confirm-password"
              size="large"
              prefix={<LockOutlined />}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
              placeholder="Repeat your password"
              autoComplete="new-password"
            />
          </label>
        )}
      </form.Field>
      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(submitting) => (
          <Button
            type="primary"
            size="large"
            htmlType="submit"
            loading={submitting || register.isPending}
            block
          >
            Create account
          </Button>
        )}
      </form.Subscribe>
      <Typography.Text className={styles.switchLink}>
        Already have an account? <Link href="/login">Sign in</Link>
      </Typography.Text>
    </form>
  );
}
