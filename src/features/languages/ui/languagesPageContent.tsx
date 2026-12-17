"use client";

import { useAuthStore } from "@/features/auth/model/auth.store";
import { LanguagesSection } from "./languagesSection";
import { LanguageCatalogSection } from "./languageCatalogSection";

export function LanguagesPageContent() {
  const user = useAuthStore((state) => state.user);
  const isAuthChecked = useAuthStore((state) => state.isAuthChecked);

  if (!isAuthChecked || !user) {
    return null;
  }

  if (user.role === "Admin") {
    return <LanguageCatalogSection />;
  }

  return <LanguagesSection userId={user.id} isEditable={true} />;
}
