import type { UserRole } from "@/types/api";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role?: UserRole;
  avatar?: string | null;
  emailVerified?: boolean;
}

export interface AuthPayload {
  accessToken?: string;
  token?: string;
  user: AuthUser;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}
