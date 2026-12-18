"use client";

import {
  CheckOutlined,
  CloseOutlined,
  DeleteOutlined,
  EditOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { useForm } from "@tanstack/react-form";
import {
  Button,
  Checkbox,
  Input,
  Popconfirm,
  Progress,
  Space,
  Typography,
} from "antd";
import { useState } from "react";
import {
  orbitflowColors,
  orbitflowRadius,
  orbitflowSpacing,
} from "@/theme/tokens";
import {
  useCreateSubTask,
  useDeleteSubTask,
  useToggleSubTask,
  useUpdateSubTask,
} from "../hooks";
import { createSubTaskSchema } from "../schemas/task.schema";
import type { SubTask } from "../types/tasks.types";
import { AssigneeAvatar } from "./TaskBadges";

const { Text } = Typography;
const colors = orbitflowColors.light;

interface SubTaskChecklistProps {
  taskId: string;
  subtasks: SubTask[];
}

export function SubTaskChecklist({ taskId, subtasks }: SubTaskChecklistProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState("");

  const createSubTaskMutation = useCreateSubTask(taskId);
  const updateSubTaskMutation = useUpdateSubTask(taskId);
  const toggleSubTaskMutation = useToggleSubTask(taskId);
  const deleteSubTaskMutation = useDeleteSubTask(taskId);

  const total = subtasks.length;
  const completed = subtasks.filter((item) => item.isCompleted).length;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  const addForm = useForm({
    defaultValues: {
      title: "",
      description: "",
      assigneeId: "",
    },
    validators: {
      onSubmit: ({ value }) => {
        const parsed = createSubTaskSchema.safeParse(value);
        if (!parsed.success) {
          return (
            parsed.error.issues[0]?.message ?? "Sub-task title is required"
          );
        }
        return undefined;
      },
    },
    onSubmit: async ({ value }) => {
      const parsed = createSubTaskSchema.parse(value);
      await createSubTaskMutation.mutateAsync({
        title: parsed.title,
        description: parsed.description || null,
        assigneeId: parsed.assigneeId || null,
      });
      addForm.reset();
    },
  });

  const handleSaveEdit = async (subtask: SubTask) => {
    const trimmed = editingTitle.trim();
    if (!trimmed) return;
    await updateSubTaskMutation.mutateAsync({
      subtaskId: subtask.id,
      payload: { title: trimmed },
    });
    setEditingId(null);
    setEditingTitle("");
  };

  return (
    <div
      style={{
        backgroundColor: colors.surfaceCard,
        border: `1px solid ${colors.border}`,
        borderRadius: orbitflowRadius.lg,
        padding: orbitflowSpacing.gutterMd,
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8,
        }}
      >
        <Text strong style={{ fontSize: 15, color: colors.onSurface }}>
          Sub-tasks
        </Text>
        <Text style={{ fontSize: 12, color: colors.onSurfaceMuted }}>
          {completed} of {total} completed · {percent}%
        </Text>
      </div>

      <Progress
        percent={percent}
        showInfo={false}
        strokeColor={colors.primary}
        railColor={colors.borderSubtle}
        size="small"
      />

      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {subtasks.length === 0 ? (
          <Text style={{ fontSize: 13, color: colors.onSurfaceMuted }}>
            No sub-tasks yet. Add checklist items below to track progress.
          </Text>
        ) : (
          subtasks.map((subtask) => {
            const isEditing = editingId === subtask.id;

            return (
              <div
                key={subtask.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 8,
                  padding: "6px 8px",
                  borderRadius: orbitflowRadius.sm,
                  border: `1px solid ${colors.borderSubtle}`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    flex: 1,
                    minWidth: 0,
                  }}
                >
                  <Checkbox
                    checked={subtask.isCompleted}
                    onChange={() => toggleSubTaskMutation.mutate(subtask.id)}
                  />
                  {isEditing ? (
                    <Input
                      size="small"
                      value={editingTitle}
                      onChange={(e) => setEditingTitle(e.target.value)}
                      onPressEnter={() => void handleSaveEdit(subtask)}
                      autoFocus
                    />
                  ) : (
                    <Text
                      style={{
                        fontSize: 13,
                        color: subtask.isCompleted
                          ? colors.onSurfaceMuted
                          : colors.onSurface,
                        textDecoration: subtask.isCompleted
                          ? "line-through"
                          : "none",
                        wordBreak: "break-word",
                      }}
                    >
                      {subtask.title}
                    </Text>
                  )}
                </div>

                <Space size={4}>
                  {subtask.assignee && (
                    <AssigneeAvatar user={subtask.assignee} size={20} />
                  )}

                  {isEditing ? (
                    <>
                      <Button
                        type="text"
                        size="small"
                        icon={<CheckOutlined />}
                        loading={updateSubTaskMutation.isPending}
                        onClick={() => void handleSaveEdit(subtask)}
                        aria-label="Save sub-task"
                      />
                      <Button
                        type="text"
                        size="small"
                        icon={<CloseOutlined />}
                        onClick={() => {
                          setEditingId(null);
                          setEditingTitle("");
                        }}
                        aria-label="Cancel sub-task edit"
                      />
                    </>
                  ) : (
                    <>
                      <Button
                        type="text"
                        size="small"
                        icon={<EditOutlined />}
                        onClick={() => {
                          setEditingId(subtask.id);
                          setEditingTitle(subtask.title);
                        }}
                        aria-label="Edit sub-task"
                      />
                      <Popconfirm
                        title="Delete this sub-task?"
                        okText="Delete"
                        cancelText="Cancel"
                        okButtonProps={{ danger: true }}
                        onConfirm={() =>
                          deleteSubTaskMutation.mutate(subtask.id)
                        }
                      >
                        <Button
                          type="text"
                          size="small"
                          danger
                          icon={<DeleteOutlined />}
                          aria-label="Delete sub-task"
                        />
                      </Popconfirm>
                    </>
                  )}
                </Space>
              </div>
            );
          })
        )}
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          event.stopPropagation();
          void addForm.handleSubmit();
        }}
        style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}
      >
        <addForm.Field name="title">
          {(field) => (
            <Input
              prefix={<PlusOutlined style={{ color: colors.onSurfaceMuted }} />}
              placeholder="Add sub-task..."
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
            />
          )}
        </addForm.Field>
        <Button
          type="default"
          htmlType="submit"
          loading={createSubTaskMutation.isPending}
        >
          Add
        </Button>
      </form>
    </div>
  );
}
