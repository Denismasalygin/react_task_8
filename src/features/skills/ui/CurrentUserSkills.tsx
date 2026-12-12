"use client";

import { useAuthStore } from "@/features/auth/model/auth.store";
import { SkillsSection } from "./skillsSection";

export function CurrentUserSkills() {
  const user = useAuthStore((state) => state.user);

  if (!user) {
    return null;
  }

  return <SkillsSection isEditable={true} userId={user.id} />;
}
