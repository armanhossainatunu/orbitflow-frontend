"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query/query-keys";
import {
  assignWorkspaceClient,
  assignWorkspaceMember,
  createWorkspace,
  getWorkspace,
  listWorkspaceClients,
  listWorkspaceMembers,
  listWorkspaces,
  removeWorkspaceClient,
  removeWorkspaceMember,
  updateWorkspace,
} from "../api/workspaces.api";
import type {
  AssignWorkspaceUserInput,
  CreateWorkspaceInput,
  ListWorkspacesParams,
  UpdateWorkspaceInput,
} from "../types/workspaces.types";

export function useWorkspaces(params: ListWorkspacesParams) {
  return useQuery({
    queryKey: queryKeys.workspaces.list({
      organizationId: params.organizationId,
      type: params.type,
    }),
    queryFn: () => listWorkspaces(params),
    enabled: Boolean(params.organizationId),
  });
}

export function useWorkspace(workspaceId: string) {
  return useQuery({
    queryKey: queryKeys.workspaces.detail(workspaceId),
    queryFn: () => getWorkspace(workspaceId),
    enabled: Boolean(workspaceId),
  });
}

export function useWorkspaceMembers(workspaceId: string) {
  return useQuery({
    queryKey: queryKeys.workspaces.members(workspaceId),
    queryFn: () => listWorkspaceMembers(workspaceId),
    enabled: Boolean(workspaceId),
  });
}

export function useWorkspaceClients(workspaceId: string) {
  return useQuery({
    queryKey: queryKeys.workspaces.clients(workspaceId),
    queryFn: () => listWorkspaceClients(workspaceId),
    enabled: Boolean(workspaceId),
  });
}

export function useCreateWorkspace() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateWorkspaceInput) => createWorkspace(input),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: queryKeys.workspaces.lists(),
      }),
  });
}

export function useUpdateWorkspace() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      workspaceId,
      input,
    }: {
      workspaceId: string;
      input: UpdateWorkspaceInput;
    }) => updateWorkspace(workspaceId, input),
    onSuccess: (_workspace, { workspaceId }) =>
      Promise.all([
        queryClient.invalidateQueries({
          queryKey: queryKeys.workspaces.detail(workspaceId),
        }),
        queryClient.invalidateQueries({
          queryKey: queryKeys.workspaces.lists(),
        }),
      ]),
  });
}

export function useAssignWorkspaceMember() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      workspaceId,
      input,
    }: {
      workspaceId: string;
      input: AssignWorkspaceUserInput;
    }) => assignWorkspaceMember(workspaceId, input),
    onSuccess: (_member, { workspaceId }) =>
      queryClient.invalidateQueries({
        queryKey: queryKeys.workspaces.members(workspaceId),
      }),
  });
}

export function useAssignWorkspaceClient() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      workspaceId,
      input,
    }: {
      workspaceId: string;
      input: AssignWorkspaceUserInput;
    }) => assignWorkspaceClient(workspaceId, input),
    onSuccess: (_client, { workspaceId }) =>
      queryClient.invalidateQueries({
        queryKey: queryKeys.workspaces.clients(workspaceId),
      }),
  });
}

export function useRemoveWorkspaceMember() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      workspaceId,
      userId,
    }: {
      workspaceId: string;
      userId: string;
    }) => removeWorkspaceMember(workspaceId, userId),
    onSuccess: (_member, { workspaceId }) =>
      queryClient.invalidateQueries({
        queryKey: queryKeys.workspaces.members(workspaceId),
      }),
  });
}

export function useRemoveWorkspaceClient() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      workspaceId,
      userId,
    }: {
      workspaceId: string;
      userId: string;
    }) => removeWorkspaceClient(workspaceId, userId),
    onSuccess: (_client, { workspaceId }) =>
      queryClient.invalidateQueries({
        queryKey: queryKeys.workspaces.clients(workspaceId),
      }),
  });
}
