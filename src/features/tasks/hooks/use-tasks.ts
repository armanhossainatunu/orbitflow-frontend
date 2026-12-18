"use client";

import { useQuery } from "@tanstack/react-query";
import { type QueryFilters, queryKeys } from "@/lib/query/query-keys";
import { tasksApi } from "../api/tasks.api";
import type { TaskListFilters } from "../types/tasks.types";

export const taskSubtasksQueryKey = (taskId: string) =>
  [...queryKeys.tasks.detail(taskId), "subtasks"] as const;

export function useTasks(filters?: TaskListFilters, enabled = true) {
  return useQuery({
    queryKey: queryKeys.tasks.list(filters as QueryFilters | undefined),
    queryFn: () => tasksApi.getTasks(filters),
    enabled,
  });
}

export function useProjectTasks(
  projectId: string | undefined,
  filters?: Omit<TaskListFilters, "projectId">,
  enabled = true,
) {
  const mergedFilters: TaskListFilters | undefined = projectId
    ? { ...filters, projectId }
    : filters;

  return useQuery({
    queryKey: queryKeys.tasks.list(mergedFilters as QueryFilters | undefined),
    queryFn: () => {
      if (!projectId) {
        throw new Error("Project ID is required");
      }
      return tasksApi.getProjectTasks(projectId, filters);
    },
    enabled: Boolean(projectId) && enabled,
  });
}

export function useTaskDetail(taskId: string | null | undefined) {
  return useQuery({
    queryKey: queryKeys.tasks.detail(taskId ?? ""),
    queryFn: async () => {
      if (!taskId) {
        throw new Error("Task ID is required");
      }
      const res = await tasksApi.getTaskById(taskId);
      return res.data;
    },
    enabled: Boolean(taskId),
  });
}

export function useSubTasks(taskId: string | null | undefined) {
  return useQuery({
    queryKey: taskSubtasksQueryKey(taskId ?? ""),
    queryFn: async () => {
      if (!taskId) {
        throw new Error("Task ID is required");
      }
      const res = await tasksApi.getSubTasks(taskId);
      return res.data;
    },
    enabled: Boolean(taskId),
  });
}
