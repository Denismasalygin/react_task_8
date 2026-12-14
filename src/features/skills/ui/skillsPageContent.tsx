"use client";

import { useAuthStore } from "@/features/auth/model/auth.store";
import { SkillsSection } from "./skillsSection";

export function SkillsPageContent() {
  const currentUser = useAuthStore((state) => state.user);

  if (!currentUser?.id) {
    return null;
  }

  return <SkillsSection userId={currentUser.id} isEditable={true} />;
}
