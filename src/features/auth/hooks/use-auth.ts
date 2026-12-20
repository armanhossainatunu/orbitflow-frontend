"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login, logout, register } from "../api/auth.api";
import type { LoginInput, RegisterInput } from "../types/auth.types";

export function useLogin() {
  return useMutation({
    mutationFn: (input: LoginInput) => login(input),
  });
}

export function useRegister() {
  return useMutation({
    mutationFn: (input: RegisterInput) => register(input),
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.clear();
    },
  });
}
