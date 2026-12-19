export type OrganizationRole =
  | "ORG_ADMIN"
  | "ORG_MEMBER"
  | "PROJECT_MANAGER"
  | "TEAM_MEMBER"
  | "CLIENT_APPROVER"
  | "CLIENT_VIEWER";

export type MemberStatus = "ACTIVE" | "INVITED" | "SUSPENDED" | "REMOVED";

export type InvitationStatus = "PENDING" | "ACCEPTED" | "EXPIRED" | "REVOKED";

export interface OrganizationCounts {
  members: number;
  workspaces: number;
}

export interface OrganizationSummary {
  id: string;
  name: string;
  slug: string;
  logo?: string | null;
  description?: string | null;
  isArchived: boolean;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  _count?: OrganizationCounts;
  role?: OrganizationRole;
}

export interface OrganizationMember {
  id: string;
  userId: string;
  role: OrganizationRole;
  status: MemberStatus;
  joinedAt: string;
  user: {
    id: string;
    name: string;
    email: string;
    avatar?: string | null;
  };
}

export interface OrganizationDetail extends OrganizationSummary {
  members: OrganizationMember[];
}

export interface OrganizationInvitation {
  id: string;
  organizationId: string;
  workspaceId?: string | null;
  email: string;
  role: OrganizationRole;
  invitationType: "MEMBER" | "CLIENT";
  status: InvitationStatus;
  invitedBy: string;
  expiresAt: string;
  acceptedAt?: string | null;
  revokedAt?: string | null;
  createdAt: string;
  workspace?: {
    id: string;
    name: string;
    type: string;
  } | null;
  inviter?: {
    id: string;
    name: string;
    email: string;
  };
}

export interface CreateOrganizationPayload {
  name: string;
  slug?: string;
  description?: string | null;
}

export interface UpdateOrganizationPayload {
  name?: string;
  slug?: string;
  description?: string | null;
  logo?: string | null;
  isArchived?: boolean;
}

export interface SendInvitationPayload {
  email: string;
  role: OrganizationRole;
  workspaceId?: string;
}
