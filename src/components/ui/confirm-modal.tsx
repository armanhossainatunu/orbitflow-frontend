"use client";

import { Modal } from "antd";
import type { ReactNode } from "react";

export interface ConfirmModalProps {
  open: boolean;
  title: string;
  description?: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmModal({
  open,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  destructive = false,
  loading = false,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  return (
    <Modal
      open={open}
      title={title}
      okText={confirmLabel}
      cancelText={cancelLabel}
      okButtonProps={{
        danger: destructive,
        loading,
      }}
      onOk={onConfirm}
      onCancel={onCancel}
      centered
    >
      {description ? (
        <div style={{ color: "var(--of-on-surface-secondary)" }}>
          {description}
        </div>
      ) : null}
    </Modal>
  );
}
