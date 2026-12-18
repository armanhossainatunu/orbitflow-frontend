import { apiClient } from "@/lib/api/client";
import type { ApiResponse } from "@/types/api";
import type {
  AddOrganizationMemberInput,
  CreateOrganizationInput,
  Organization,
  OrganizationMember,
  OrganizationRole,
  OrganizationWithRole,
  UpdateOrganizationInput,
} from "../types/organizations.types";
// generate organization path
const organizationPath = (organizationId: string) =>
  `/organizations/${encodeURIComponent(organizationId)}`;
// get my organizations
export async function getMyOrganizations(): Promise<OrganizationWithRole[]> {
  const response =
    await apiClient<ApiResponse<OrganizationWithRole[]>>("/organizations/my");
  return response.data;
}
// get organization
export async function getOrganization(
  organizationId: string,
): Promise<OrganizationWithRole> {
  const response = await apiClient<ApiResponse<OrganizationWithRole>>(
    organizationPath(organizationId),
  );
  return response.data;
}
// create organization
export async function createOrganization(
  input: CreateOrganizationInput,
): Promise<Organization> {
  const response = await apiClient<ApiResponse<Organization>>(
    "/organizations",
    {
      method: "POST",
      body: input,
    },
  );
  return response.data;
}
// update organization
export async function updateOrganization(
  organizationId: string,
  input: UpdateOrganizationInput,
): Promise<Organization> {
  const response = await apiClient<ApiResponse<Organization>>(
    organizationPath(organizationId),
    {
      method: "PATCH",
      body: input,
    },
  );
  return response.data;
}
// get organization members
export async function getOrganizationMembers(
  organizationId: string,
): Promise<OrganizationMember[]> {
  const response = await apiClient<ApiResponse<OrganizationMember[]>>(
    `${organizationPath(organizationId)}/members`,
  );
  return response.data;
}
// add organization member
export async function addOrganizationMember(
  organizationId: string,
  input: AddOrganizationMemberInput,
): Promise<OrganizationMember> {
  const response = await apiClient<ApiResponse<OrganizationMember>>(
    `${organizationPath(organizationId)}/members`,
    {
      method: "POST",
      body: input,
    },
  );
  return response.data;
}
// update organization member role
export async function updateOrganizationMemberRole(
  organizationId: string,
  userId: string,
  role: OrganizationRole,
): Promise<OrganizationMember> {
  const response = await apiClient<ApiResponse<OrganizationMember>>(
    `${organizationPath(organizationId)}/members/${encodeURIComponent(userId)}/role`,
    {
      method: "PATCH",
      body: { role },
    },
  );
  return response.data;
}
// delete organization member
export async function removeOrganizationMember(
  organizationId: string,
  userId: string,
): Promise<OrganizationMember> {
  const response = await apiClient<ApiResponse<OrganizationMember>>(
    `${organizationPath(organizationId)}/members/${encodeURIComponent(userId)}`,
    {
      method: "DELETE",
    },
  );
  return response.data;
}
