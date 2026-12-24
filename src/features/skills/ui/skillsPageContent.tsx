"use client";

import { useAuthStore } from "@/features/auth/model/auth.store";
import { SkillsSection } from "./skillsSection";
import { SkillCatalogSection } from "./skillCatalogSection";

export function SkillsPageContent() {
  const currentUser = useAuthStore((state) => state.user);
  const isAuthChecked = useAuthStore((state) => state.isAuthChecked);

  if (!isAuthChecked || !currentUser?.id) {
    return null;
  }

  if (currentUser.role === "Admin") {
    return <SkillCatalogSection />;
  }

  return <SkillsSection userId={currentUser.id} isEditable={true} />;
}
