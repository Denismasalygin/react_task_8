"use client";

import { useEffect } from "react";

import { getCurrentUser } from "@/features/auth/api/user.api";
import { useAuthStore } from "@/features/auth/model/auth.store";

import ThemeInitializer from "./ThemeInitializer";
import type { ProvidersProps } from "./ProvidersProps.types";

export default function Providers({ children }: ProvidersProps) {
  const setUser = useAuthStore((state) => state.setUser);
  const logout = useAuthStore((state) => state.logout);
  const setAuthChecked = useAuthStore((state) => state.setAuthChecked);
  const isAuthChecked = useAuthStore((state) => state.isAuthChecked);

  useEffect(() => {
    if (isAuthChecked) return;

    getCurrentUser()
      .then((user) => {
        setUser(user);
      })
      .catch(() => {
        logout();
      })
      .finally(() => {
        setAuthChecked(true);
      });
  }, [isAuthChecked, setUser, logout, setAuthChecked]);

  return (
    <>
      <ThemeInitializer />
      {children}
    </>
  );
}
