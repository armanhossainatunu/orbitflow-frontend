"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { App } from "antd";
import { parseApiError } from "@/lib/api/client";
import { queryKeys } from "@/lib/query/query-keys";
import { tasksApi } from "../api/tasks.api";
import type {
  AssignTaskPayload,
  CreateTaskPayload,
  MoveTaskPayload,
  Task,
  TaskListResponse,
  UpdateTaskPayload,
} from "../types/tasks.types";

export function useCreateTask() {
  const queryClient = useQueryClient();
  const { message } = App.useApp();

  return useMutation({
    mutationFn: (payload: CreateTaskPayload) => tasksApi.createTask(payload),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.tasks.lists() });
      message.success(res.message || "Task created successfully");
    },
    onError: (error) => {
      message.error(parseApiError(error).message);
    },
  });
}

export function useUpdateTask() {
  const queryClient = useQueryClient();
  const { message } = App.useApp();

  return useMutation({
    mutationFn: ({
      taskId,
      payload,
    }: {
      taskId: string;
      payload: UpdateTaskPayload;
    }) => tasksApi.updateTask(taskId, payload),
    onSuccess: (res, { taskId }) => {
      queryClient.setQueryData<Task>(queryKeys.tasks.detail(taskId), res.data);
      queryClient.invalidateQueries({ queryKey: queryKeys.tasks.lists() });
      message.success(res.message || "Task updated successfully");
    },
    onError: (error) => {
      const apiErr = parseApiError(error);
      if (apiErr.status === 409) {
        message.warning(
          apiErr.message ||
            "Task was updated by someone else. Refreshing latest data.",
        );
        queryClient.invalidateQueries({ queryKey: queryKeys.tasks.all });
        return;
      }
      message.error(apiErr.message);
    },
  });
}

export function useMoveTask() {
  const queryClient = useQueryClient();
  const { message } = App.useApp();

  return useMutation({
    mutationFn: ({
      taskId,
      payload,
    }: {
      taskId: string;
      payload: MoveTaskPayload;
    }) => tasksApi.moveTask(taskId, payload),
    onMutate: async ({ taskId, payload }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.tasks.lists() });

      const previousLists = queryClient.getQueriesData<TaskListResponse>({
        queryKey: queryKeys.tasks.lists(),
      });

      queryClient.setQueriesData<TaskListResponse>(
        { queryKey: queryKeys.tasks.lists() },
        (old) => {
          if (!old) return old;
          return {
            ...old,
            data: old.data.map((task) =>
              task.id === taskId
                ? {
                    ...task,
                    status: payload.status,
                    position: payload.position,
                  }
                : task,
            ),
          };
        },
      );

      return { previousLists };
    },
    onError: (error, _variables, context) => {
      if (context?.previousLists) {
        for (const [key, data] of context.previousLists) {
          queryClient.setQueryData(key, data);
        }
      }
      const apiErr = parseApiError(error);
      if (apiErr.status === 409) {
        message.warning(
          apiErr.message || "Version conflict detected. Board refreshed.",
        );
      } else {
        message.error(apiErr.message);
      }
    },
    onSuccess: (res, { taskId }) => {
      queryClient.setQueryData<Task>(queryKeys.tasks.detail(taskId), res.data);
    },
    onSettled: (_data, _error, { taskId }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.tasks.lists() });
      queryClient.invalidateQueries({
        queryKey: queryKeys.tasks.detail(taskId),
      });
    },
  });
}

export function useAssignTask() {
  const queryClient = useQueryClient();
  const { message } = App.useApp();

  return useMutation({
    mutationFn: ({
      taskId,
      payload,
    }: {
      taskId: string;
      payload: AssignTaskPayload;
    }) => tasksApi.assignTask(taskId, payload),
    onSuccess: (res, { taskId }) => {
      queryClient.setQueryData<Task>(queryKeys.tasks.detail(taskId), res.data);
      queryClient.invalidateQueries({ queryKey: queryKeys.tasks.lists() });
      message.success("Task assignee updated");
    },
    onError: (error) => {
      message.error(parseApiError(error).message);
    },
  });
}

export function useDeleteTask() {
  const queryClient = useQueryClient();
  const { message } = App.useApp();

  return useMutation({
    mutationFn: (taskId: string) => tasksApi.deleteTask(taskId),
    onSuccess: (res, taskId) => {
      queryClient.removeQueries({ queryKey: queryKeys.tasks.detail(taskId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.tasks.lists() });
      message.success(res.message || "Task deleted successfully");
    },
    onError: (error) => {
      message.error(parseApiError(error).message);
    },
  });
}
