export type WorkspaceType = "INTERNAL" | "CLIENT";

export interface Workspace {
  id: string;
  organizationId: string;
  name: string;
  type: WorkspaceType;
  description: string | null;
  settings: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

interface CreateWorkspaceBaseInput {
  organizationId: string;
  name: string;
  description?: string | null;
}

export interface CreateInternalWorkspaceInput extends CreateWorkspaceBaseInput {
  type: "INTERNAL";
}

export interface CreateClientWorkspaceInput extends CreateWorkspaceBaseInput {
  type: "CLIENT";
  monthlyRetainerHours: number;
}

export type CreateWorkspaceInput =
  CreateInternalWorkspaceInput | CreateClientWorkspaceInput;

export interface UpdateWorkspaceInput {
  name?: string;
  description?: string | null;
  monthlyRetainerHours?: number;
}

export interface ListWorkspacesParams {
  organizationId: string;
  type?: WorkspaceType;
}

export interface WorkspaceUser {
  workspaceId: string;
  organizationId: string;
  userId: string;
  createdAt: string;
  user?: {
    id: string;
    name: string;
    email: string;
  };
}

export interface AssignWorkspaceUserInput {
  userId: string;
}
