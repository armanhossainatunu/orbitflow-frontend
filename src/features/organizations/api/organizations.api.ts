import { apiClient } from "@/lib/api/client";
import type { ApiResponse, PaginatedResponse } from "@/types/api";
import type {
  CreateOrganizationPayload,
  OrganizationDetail,
  OrganizationInvitation,
  OrganizationMember,
  OrganizationRole,
  OrganizationSummary,
  SendInvitationPayload,
  UpdateOrganizationPayload,
} from "../types/organizations.types";

const ORG_ID_KEY = "orbitflow_organization_id";

export function persistActiveOrgId(orgId: string | null): void {
  if (typeof window === "undefined") return;
  if (orgId) {
    window.localStorage.setItem(ORG_ID_KEY, orgId);
  } else {
    window.localStorage.removeItem(ORG_ID_KEY);
  }
}

export function getStoredOrgId(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(ORG_ID_KEY);
}

export const organizationsApi = {
  async getMyOrganizations(): Promise<ApiResponse<OrganizationSummary[]>> {
    return apiClient<ApiResponse<OrganizationSummary[]>>("/organizations/my");
  },

  async getOrganizationById(
    orgId: string,
  ): Promise<ApiResponse<OrganizationDetail>> {
    return apiClient<ApiResponse<OrganizationDetail>>(
      `/organizations/${orgId}`,
    );
  },

  async createOrganization(
    payload: FormData | CreateOrganizationPayload,
  ): Promise<ApiResponse<OrganizationSummary>> {
    return apiClient<ApiResponse<OrganizationSummary>>("/organizations", {
      method: "POST",
      body: payload,
    });
  },

  async updateOrganization(
    orgId: string,
    payload: FormData | UpdateOrganizationPayload,
  ): Promise<ApiResponse<OrganizationSummary>> {
    return apiClient<ApiResponse<OrganizationSummary>>(
      `/organizations/${orgId}`,
      {
        method: "PATCH",
        body: payload,
      },
    );
  },

  async updateMemberRole(
    orgId: string,
    userId: string,
    role: OrganizationRole,
  ): Promise<ApiResponse<OrganizationMember>> {
    return apiClient<ApiResponse<OrganizationMember>>(
      `/organizations/${orgId}/members/${userId}/role`,
      {
        method: "PATCH",
        body: { role },
      },
    );
  },

  async removeMember(
    orgId: string,
    userId: string,
  ): Promise<ApiResponse<OrganizationMember>> {
    return apiClient<ApiResponse<OrganizationMember>>(
      `/organizations/${orgId}/members/${userId}`,
      {
        method: "DELETE",
      },
    );
  },

  async listInvitations(params?: {
    status?: string;
    page?: number;
    limit?: number;
  }): Promise<PaginatedResponse<OrganizationInvitation>> {
    return apiClient<PaginatedResponse<OrganizationInvitation>>(
      "/invitations",
      {
        query: params,
      },
    );
  },

  async sendInvitation(
    payload: SendInvitationPayload,
  ): Promise<ApiResponse<OrganizationInvitation>> {
    return apiClient<ApiResponse<OrganizationInvitation>>("/invitations", {
      method: "POST",
      body: payload,
    });
  },

  async resendInvitation(
    invitationId: string,
  ): Promise<ApiResponse<OrganizationInvitation>> {
    return apiClient<ApiResponse<OrganizationInvitation>>(
      `/invitations/${invitationId}/resend`,
      {
        method: "POST",
      },
    );
  },

  async revokeInvitation(
    invitationId: string,
  ): Promise<ApiResponse<OrganizationInvitation>> {
    return apiClient<ApiResponse<OrganizationInvitation>>(
      `/invitations/${invitationId}/revoke`,
      {
        method: "PATCH",
      },
    );
  },
};
