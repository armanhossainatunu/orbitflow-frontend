"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query/query-keys";
import { organizationsApi, persistActiveOrgId } from "../api/organizations.api";
import type {
  CreateOrganizationPayload,
  OrganizationRole,
  SendInvitationPayload,
  UpdateOrganizationPayload,
} from "../types/organizations.types";

export function useMyOrganizationsQuery(enabled = true) {
  return useQuery({
    queryKey: queryKeys.organizations.lists(),
    queryFn: () => organizationsApi.getMyOrganizations(),
    select: (res) => res?.data ?? [],
    enabled,
  });
}

export function useOrganizationDetailQuery(orgId: string | null) {
  return useQuery({
    queryKey: queryKeys.organizations.detail(orgId ?? ""),
    queryFn: () => organizationsApi.getOrganizationById(orgId ?? ""),
    select: (res) => res?.data ?? null,
    enabled: Boolean(orgId),
  });
}

export function useCreateOrganizationMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: FormData | CreateOrganizationPayload) =>
      organizationsApi.createOrganization(payload),
    onSuccess: (res) => {
      if (res?.data?.id) {
        persistActiveOrgId(res.data.id);
      }
      void queryClient.invalidateQueries({
        queryKey: queryKeys.organizations.all,
      });
    },
  });
}

export function useUpdateOrganizationMutation(orgId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: FormData | UpdateOrganizationPayload) =>
      organizationsApi.updateOrganization(orgId, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: queryKeys.organizations.detail(orgId),
      });
      void queryClient.invalidateQueries({
        queryKey: queryKeys.organizations.lists(),
      });
    },
  });
}

export function useUpdateMemberRoleMutation(orgId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      userId,
      role,
    }: {
      userId: string;
      role: OrganizationRole;
    }) => organizationsApi.updateMemberRole(orgId, userId, role),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: queryKeys.organizations.detail(orgId),
      });
      void queryClient.invalidateQueries({
        queryKey: queryKeys.organizations.lists(),
      });
    },
  });
}

export function useRemoveMemberMutation(orgId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userId: string) =>
      organizationsApi.removeMember(orgId, userId),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: queryKeys.organizations.detail(orgId),
      });
      void queryClient.invalidateQueries({
        queryKey: queryKeys.organizations.lists(),
      });
    },
  });
}

export function useInvitationsQuery(
  orgId: string | null,
  params?: { status?: string; page?: number; limit?: number },
) {
  return useQuery({
    queryKey: [
      ...queryKeys.organizations.detail(orgId ?? ""),
      "invitations",
      params ?? {},
    ] as const,
    queryFn: () => organizationsApi.listInvitations(params),
    enabled: Boolean(orgId),
  });
}

export function useSendInvitationMutation(orgId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: SendInvitationPayload) =>
      organizationsApi.sendInvitation(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: queryKeys.organizations.detail(orgId),
      });
    },
  });
}

export function useResendInvitationMutation(orgId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (invitationId: string) =>
      organizationsApi.resendInvitation(invitationId),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: queryKeys.organizations.detail(orgId),
      });
    },
  });
}

export function useRevokeInvitationMutation(orgId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (invitationId: string) =>
      organizationsApi.revokeInvitation(invitationId),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: queryKeys.organizations.detail(orgId),
      });
    },
  });
}
