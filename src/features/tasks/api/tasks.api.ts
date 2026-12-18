import { apiClient } from "@/lib/api/client";
import type { ApiResponse } from "@/types/api";
import type {
  AssignTaskPayload,
  CreateSubTaskPayload,
  CreateTaskPayload,
  DeleteTaskResult,
  MoveTaskPayload,
  SubTask,
  Task,
  TaskListFilters,
  TaskListResponse,
  UpdateSubTaskPayload,
  UpdateTaskPayload,
} from "../types/tasks.types";

function cleanQueryParams(
  filters?: TaskListFilters,
): Record<string, string | number> | undefined {
  if (!filters) return undefined;

  const query: Record<string, string | number> = {};
  for (const [key, value] of Object.entries(filters)) {
    if (value !== undefined && value !== null && value !== "") {
      query[key] = value as string | number;
    }
  }

  return Object.keys(query).length > 0 ? query : undefined;
}

export const tasksApi = {
  getTasks(filters?: TaskListFilters): Promise<TaskListResponse> {
    return apiClient<TaskListResponse>("/tasks", {
      method: "GET",
      query: cleanQueryParams(filters),
    });
  },

  getProjectTasks(
    projectId: string,
    filters?: Omit<TaskListFilters, "projectId">,
  ): Promise<TaskListResponse> {
    return apiClient<TaskListResponse>(`/tasks/project/${projectId}`, {
      method: "GET",
      query: cleanQueryParams(filters),
    });
  },

  getTaskById(taskId: string): Promise<ApiResponse<Task>> {
    return apiClient<ApiResponse<Task>>(`/tasks/${taskId}`, {
      method: "GET",
    });
  },

  createTask(payload: CreateTaskPayload): Promise<ApiResponse<Task>> {
    return apiClient<ApiResponse<Task>>("/tasks", {
      method: "POST",
      body: payload,
    });
  },

  updateTask(
    taskId: string,
    payload: UpdateTaskPayload,
  ): Promise<ApiResponse<Task>> {
    return apiClient<ApiResponse<Task>>(`/tasks/${taskId}`, {
      method: "PATCH",
      body: payload,
    });
  },

  moveTask(
    taskId: string,
    payload: MoveTaskPayload,
  ): Promise<ApiResponse<Task>> {
    return apiClient<ApiResponse<Task>>(`/tasks/${taskId}/move`, {
      method: "PATCH",
      body: payload,
    });
  },

  assignTask(
    taskId: string,
    payload: AssignTaskPayload,
  ): Promise<ApiResponse<Task>> {
    return apiClient<ApiResponse<Task>>(`/tasks/${taskId}/assignee`, {
      method: "PATCH",
      body: payload,
    });
  },

  deleteTask(taskId: string): Promise<ApiResponse<DeleteTaskResult>> {
    return apiClient<ApiResponse<DeleteTaskResult>>(`/tasks/${taskId}`, {
      method: "DELETE",
    });
  },

  getSubTasks(taskId: string): Promise<ApiResponse<SubTask[]>> {
    return apiClient<ApiResponse<SubTask[]>>(`/tasks/${taskId}/subtasks`, {
      method: "GET",
    });
  },

  createSubTask(
    taskId: string,
    payload: CreateSubTaskPayload,
  ): Promise<ApiResponse<SubTask>> {
    return apiClient<ApiResponse<SubTask>>(`/tasks/${taskId}/subtasks`, {
      method: "POST",
      body: payload,
    });
  },

  updateSubTask(
    subtaskId: string,
    payload: UpdateSubTaskPayload,
  ): Promise<ApiResponse<SubTask>> {
    return apiClient<ApiResponse<SubTask>>(`/tasks/subtasks/${subtaskId}`, {
      method: "PATCH",
      body: payload,
    });
  },

  toggleSubTask(subtaskId: string): Promise<ApiResponse<SubTask>> {
    return apiClient<ApiResponse<SubTask>>(
      `/tasks/subtasks/${subtaskId}/toggle`,
      {
        method: "PATCH",
      },
    );
  },

  deleteSubTask(subtaskId: string): Promise<ApiResponse<SubTask>> {
    return apiClient<ApiResponse<SubTask>>(`/tasks/subtasks/${subtaskId}`, {
      method: "DELETE",
    });
  },
};
