"use client";

import { useMutation } from "@tanstack/react-query";
import authservices from "@/services/auth";
import { useAuthStore } from "@/core/authstore";
import { RegisterData } from "@/entities/registerdata";

export function useAuth() {
  const {
    user,
    accessToken,
    refreshToken,
    isAuthenticated,
    setAuth,
    logout,
  } = useAuthStore();

  // Login Mutation
  const {
    mutateAsync: login,
    isPending: isLoginPending,
    error: loginError,
  } = useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      authservices.login({ email, password }),
    onSuccess: (response) => {
      const { user, accessToken, refreshToken } = response.data;
      setAuth(user, accessToken, refreshToken);
    },
  });

  // Register Mutation
  const {
    mutateAsync: register,
    isPending: isRegisterPending,
    error: registerError,
  } = useMutation({
    mutationFn: (data: RegisterData) => authservices.register(data),
    onSuccess: (response) => {
      const { user, accessToken, refreshToken } = response.data;
      // setAuth(user, accessToken, refreshToken);
    },
  });

  const loading = isLoginPending || isRegisterPending;
  const error =
    (loginError instanceof Error ? loginError.message : null) ||
    (registerError instanceof Error ? registerError.message : null);

  return {
    user,
    accessToken,
    refreshToken,
    isAuthenticated,
    loading,
    error,
    login: (email: string, password: string) => login({ email, password }),
    register,
    logout,
  };
}
