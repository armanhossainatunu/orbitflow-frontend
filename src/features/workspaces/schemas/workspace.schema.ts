import { z } from "zod";

export const workspaceSchema = z.object({
  name: z.string().trim().min(2, "Enter at least 2 characters.").max(120),
  description: z.string().trim().max(1000),
  type: z.enum(["INTERNAL", "CLIENT"]),
  monthlyRetainerHours: z.number().min(0).max(10000),
}).refine((value) => value.type !== "CLIENT" || value.monthlyRetainerHours > 0, {
  path: ["monthlyRetainerHours"], message: "Enter monthly retainer hours for a client workspace.",
});

export type WorkspaceFormValues = z.infer<typeof workspaceSchema>;
