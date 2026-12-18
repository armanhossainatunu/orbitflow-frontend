import { apiClient } from "@/lib/api/client";
import type { ApiResponse } from "@/types/api";
import type {
  AssignWorkspaceUserInput,
  CreateWorkspaceInput,
  ListWorkspacesParams,
  UpdateWorkspaceInput,
  Workspace,
  WorkspaceUser,
} from "../types/workspaces.types";
// generate workspace path
const workspacePath = (workspaceId: string) =>
  `/workspaces/${encodeURIComponent(workspaceId)}`;
// list workspaces
export async function listWorkspaces(
  params: ListWorkspacesParams,
): Promise<Workspace[]> {
  const query = new URLSearchParams({ organizationId: params.organizationId });
  if (params.type) {
    query.set("type", params.type);
  }
  const response = await apiClient<ApiResponse<Workspace[]>>(
    `/workspaces?${query.toString()}`,
  );
  return response.data;
}
// get workspace
export async function getWorkspace(workspaceId: string): Promise<Workspace> {
  const response = await apiClient<ApiResponse<Workspace>>(
    workspacePath(workspaceId),
  );
  return response.data;
}
// create workspace
export async function createWorkspace(
  input: CreateWorkspaceInput,
): Promise<Workspace> {
  const response = await apiClient<ApiResponse<Workspace>>("/workspaces", {
    method: "POST",
    body: input,
  });
  return response.data;
}
// update workspace
export async function updateWorkspace(
  workspaceId: string,
  input: UpdateWorkspaceInput,
): Promise<Workspace> {
  const response = await apiClient<ApiResponse<Workspace>>(
    workspacePath(workspaceId),
    {
      method: "PATCH",
      body: input,
    },
  );
  return response.data;
}
//  list workspace members
export async function listWorkspaceMembers(
  workspaceId: string,
): Promise<WorkspaceUser[]> {
  const response = await apiClient<ApiResponse<WorkspaceUser[]>>(
    `${workspacePath(workspaceId)}/members`,
  );
  return response.data;
}
//  list workspace clients
export async function listWorkspaceClients(
  workspaceId: string,
): Promise<WorkspaceUser[]> {
  const response = await apiClient<ApiResponse<WorkspaceUser[]>>(
    `${workspacePath(workspaceId)}/clients`,
  );
  return response.data;
}
//  assign workspace member
export async function assignWorkspaceMember(
  workspaceId: string,
  input: AssignWorkspaceUserInput,
): Promise<WorkspaceUser> {
  const response = await apiClient<ApiResponse<WorkspaceUser>>(
    `${workspacePath(workspaceId)}/members`,
    {
      method: "POST",
      body: input,
    },
  );
  return response.data;
}
//  assign workspace client
export async function assignWorkspaceClient(
  workspaceId: string,
  input: AssignWorkspaceUserInput,
): Promise<WorkspaceUser> {
  const response = await apiClient<ApiResponse<WorkspaceUser>>(
    `${workspacePath(workspaceId)}/clients`,
    {
      method: "POST",
      body: input,
    },
  );
  return response.data;
}
//  delete workspace member
export async function removeWorkspaceMember(
  workspaceId: string,
  userId: string,
): Promise<WorkspaceUser> {
  const response = await apiClient<ApiResponse<WorkspaceUser>>(
    `${workspacePath(workspaceId)}/members/${encodeURIComponent(userId)}`,
    {
      method: "DELETE",
    },
  );
  return response.data;
}
//  delete a workspace client
export async function removeWorkspaceClient(
  workspaceId: string,
  userId: string,
): Promise<WorkspaceUser> {
  const response = await apiClient<ApiResponse<WorkspaceUser>>(
    `${workspacePath(workspaceId)}/clients/${encodeURIComponent(userId)}`,
    {
      method: "DELETE",
    },
  );
  return response.data;
}
