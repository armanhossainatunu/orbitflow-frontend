import { ApiClientError, apiClient } from "@/lib/api/client";
import type { ApiResponse } from "@/types/api";
import type {
  AuthPayload,
  LoginInput,
  RegisterInput,
} from "../types/auth.types";

export function setAuthAccessToken(token: string | null): void {
  if (typeof window === "undefined") return;
  if (token) window.localStorage.setItem("orbitflow_access_token", token);
  else window.localStorage.removeItem("orbitflow_access_token");
}

function persistAccessToken(payload: AuthPayload): AuthPayload {
  const token = payload.accessToken ?? payload.token;
  if (!token) {
    setAuthAccessToken(null);
    throw new ApiClientError(
      "The authentication response did not include an access token.",
      502,
    );
  }

  setAuthAccessToken(token);
  return payload;
}

export async function login(input: LoginInput): Promise<AuthPayload> {
  const response = await apiClient<ApiResponse<AuthPayload>>("/auth/login", {
    method: "POST",
    body: input,
  });
  if (!response.data) {
    throw new ApiClientError("The login response was incomplete.", 502);
  }
  return persistAccessToken(response.data);
}

export async function register(input: RegisterInput): Promise<AuthPayload> {
  const response = await apiClient<ApiResponse<AuthPayload>>("/auth/register", {
    method: "POST",
    body: input,
  });
  if (!response.data) {
    throw new ApiClientError("The registration response was incomplete.", 502);
  }
  return persistAccessToken(response.data);
}

export async function logout(): Promise<void> {
  await apiClient<ApiResponse<null>>("/auth/logout", { method: "POST" });
  setAuthAccessToken(null);
}
