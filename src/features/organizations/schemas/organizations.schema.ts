import { z } from "zod";

export const ORGANIZATION_ROLES = [
  "ORG_ADMIN",
  "PROJECT_MANAGER",
  "TEAM_MEMBER",
  "ORG_MEMBER",
  "CLIENT_APPROVER",
  "CLIENT_VIEWER",
] as const;

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const createOrganizationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Organization name is required")
    .max(150, "Organization name must be at most 150 characters"),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .refine(
      (val) => val.length === 0 || (val.length >= 2 && slugPattern.test(val)),
      "Slug must contain only lowercase letters, numbers, and hyphens (min 2 chars)",
    ),
  description: z
    .string()
    .trim()
    .max(2000, "Description must be at most 2000 characters"),
});

export type CreateOrganizationFormValues = z.infer<
  typeof createOrganizationSchema
>;

export const updateOrganizationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Organization name is required")
    .max(150, "Organization name must be at most 150 characters"),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(2, "Workspace URL slug must be at least 2 characters")
    .max(180, "Workspace URL slug must be at most 180 characters")
    .regex(
      slugPattern,
      "Slug must contain only lowercase letters, numbers, and hyphens",
    ),
  description: z
    .string()
    .trim()
    .max(2000, "Description must be at most 2000 characters"),
});

export type UpdateOrganizationFormValues = z.infer<
  typeof updateOrganizationSchema
>;

export const sendInvitationSchema = z.object({
  email: z.email("Enter a valid work email address"),
  role: z.enum(ORGANIZATION_ROLES),
});

export type SendInvitationFormValues = z.infer<typeof sendInvitationSchema>;
