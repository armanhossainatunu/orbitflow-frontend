import { z } from "zod";

export const organizationSchema = z.object({
  name: z.string().trim().min(2, "Enter at least 2 characters.").max(120),
  description: z.string().trim().max(1000, "Use at most 1000 characters."),
});

export const organizationResponseSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  logo: z.string().nullable(),
  description: z.string().nullable(),
  createdById: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});
