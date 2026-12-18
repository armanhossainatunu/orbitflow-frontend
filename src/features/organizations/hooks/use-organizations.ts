"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query/query-keys";
import {
  addOrganizationMember,
  createOrganization,
  getMyOrganizations,
  getOrganization,
  getOrganizationMembers,
  removeOrganizationMember,
  updateOrganization,
  updateOrganizationMemberRole,
} from "../api/organizations.api";
import type {
  AddOrganizationMemberInput,
  CreateOrganizationInput,
  OrganizationRole,
  UpdateOrganizationInput,
} from "../types/organizations.types";

function invalidateOrganizationMembership(
  queryClient: ReturnType<typeof useQueryClient>,
  organizationId: string,
) {
  return Promise.all([
    queryClient.invalidateQueries({
      queryKey: queryKeys.organizations.detail(organizationId),
    }),
    queryClient.invalidateQueries({
      queryKey: queryKeys.organizations.members(organizationId),
    }),
    queryClient.invalidateQueries({
      queryKey: queryKeys.organizations.lists(),
    }),
  ]);
}

export function useMyOrganizations() {
  return useQuery({
    queryKey: queryKeys.organizations.list(),
    queryFn: getMyOrganizations,
  });
}

export function useOrganization(organizationId: string) {
  return useQuery({
    queryKey: queryKeys.organizations.detail(organizationId),
    queryFn: () => getOrganization(organizationId),
    enabled: Boolean(organizationId),
  });
}

export function useOrganizationMembers(organizationId: string) {
  return useQuery({
    queryKey: queryKeys.organizations.members(organizationId),
    queryFn: () => getOrganizationMembers(organizationId),
    enabled: Boolean(organizationId),
  });
}

export function useCreateOrganization() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateOrganizationInput) => createOrganization(input),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: queryKeys.organizations.all,
      }),
  });
}

export function useUpdateOrganization() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      organizationId,
      input,
    }: {
      organizationId: string;
      input: UpdateOrganizationInput;
    }) => updateOrganization(organizationId, input),
    onSuccess: (_organization, { organizationId }) =>
      Promise.all([
        queryClient.invalidateQueries({
          queryKey: queryKeys.organizations.detail(organizationId),
        }),
        queryClient.invalidateQueries({
          queryKey: queryKeys.organizations.lists(),
        }),
      ]),
  });
}

export function useAddOrganizationMember() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      organizationId,
      input,
    }: {
      organizationId: string;
      input: AddOrganizationMemberInput;
    }) => addOrganizationMember(organizationId, input),
    onSuccess: (_member, { organizationId }) =>
      invalidateOrganizationMembership(queryClient, organizationId),
  });
}

export function useUpdateOrganizationMemberRole() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      organizationId,
      userId,
      role,
    }: {
      organizationId: string;
      userId: string;
      role: OrganizationRole;
    }) => updateOrganizationMemberRole(organizationId, userId, role),
    onSuccess: (_member, { organizationId }) =>
      invalidateOrganizationMembership(queryClient, organizationId),
  });
}

export function useRemoveOrganizationMember() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      organizationId,
      userId,
    }: {
      organizationId: string;
      userId: string;
    }) => removeOrganizationMember(organizationId, userId),
    onSuccess: (_member, { organizationId }) =>
      invalidateOrganizationMembership(queryClient, organizationId),
  });
}
