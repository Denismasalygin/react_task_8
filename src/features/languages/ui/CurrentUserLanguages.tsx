"use client";

import { useAuthStore } from "@/features/auth/model/auth.store";
import { LanguagesSection } from "./languagesSection";

export function CurrentUserLanguages() {
  const user = useAuthStore((state) => state.user);

  if (!user) {
    return null;
  }

  return <LanguagesSection isEditable={true} userId={user.id} />;
}
