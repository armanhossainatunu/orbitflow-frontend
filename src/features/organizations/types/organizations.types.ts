import type { z } from "zod";
import type { organizationResponseSchema } from "../schemas/organization.schema";

export type OrganizationRole = "ORG_ADMIN" | "ORG_MEMBER";

export type MemberStatus = "ACTIVE" | "INVITED" | "SUSPENDED";

export type Organization = z.infer<typeof organizationResponseSchema>;

export interface OrganizationWithRole extends Organization {
  role: OrganizationRole;
}

export interface CreateOrganizationInput {
  name: string;
  logo?: string | null;
  description?: string | null;
}

export type UpdateOrganizationInput = Partial<CreateOrganizationInput>;

export interface OrganizationMember {
  organizationId: string;
  userId: string;
  role: OrganizationRole;
  status: MemberStatus;
  joinedAt: string;
  createdAt: string;
  updatedAt?: string;
  id?: string;
  user?: {
    id: string;
    name: string;
    email: string;
  };
}

export interface AddOrganizationMemberInput {
  userId: string;
}
