import { useState } from "react";
import { useRouter } from "@/i18n/navigation";

import { logout as logoutRequest } from "@/features/auth/api/logout.api";
import { useAuthStore } from "@/features/auth/model/auth.store";

export function useLogout() {
  const router = useRouter();
  const clearAuth = useAuthStore((state) => state.logout);

  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const handleLogout = async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);
    setLogoutError("");

    try {
      await logoutRequest();
      clearAuth();
      router.replace("/auth/login");
    } catch (error) {
      console.error("Logout failed:", error);
      setLogoutError("Не удалось выйти из аккаунта. Попробуйте ещё раз.");
      setIsLoggingOut(false);
    }
  };

  return { handleLogout, isLoggingOut, logoutError };
}
