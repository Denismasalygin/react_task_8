"use client";

import { useEffect } from "react";

import { getCurrentUser } from "@/features/auth/api/user.api";
import { useAuthStore } from "@/features/auth/model/auth.store";
import { useRouter, usePathname } from "@/i18n/navigation";
import { APP_ROUTES } from "@/shared/constants/app-routes";

import ThemeInitializer from "./ThemeInitializer";
import type { ProvidersProps } from "./providers.type";

export default function Providers({ children }: ProvidersProps) {
  const { isAuthChecked, isAuthenticated, setUser, logout } = useAuthStore();

  const pathname = usePathname();
  const router = useRouter();

  const protectedPage =
    /^\/(?:users|employees|cvs|resume|projects|languages|departments|positions|skills|settings)(?:\/|$)/.test(
      pathname,
    );

  const guestPage = pathname === APP_ROUTES.login || pathname === APP_ROUTES.signup;
  const canRender = guestPage
    ? isAuthChecked && !isAuthenticated
    : !protectedPage || (isAuthChecked && isAuthenticated);

  useEffect(() => {
    if (isAuthChecked) return;

    let active = true;

    getCurrentUser()
      .then((user) => {
        if (active) setUser(user);
      })
      .catch(() => {
        if (active) logout();
      });

    return () => {
      active = false;
    };
  }, [isAuthChecked, setUser, logout]);

  useEffect(() => {
    if (!isAuthChecked) return;

    if (guestPage && isAuthenticated) {
      router.replace(APP_ROUTES.employees);
    } else if (protectedPage && !isAuthenticated) {
      router.replace(APP_ROUTES.login);
    }
  }, [guestPage, isAuthChecked, isAuthenticated, protectedPage, router]);

  return (
    <>
      <ThemeInitializer />
      {canRender && children}
    </>
  );
}
