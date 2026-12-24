"use client";

import { useAuthStore } from "@/features/auth/model/auth.store";
import { ProjectCatalogSection } from "./projectCatalogSection";

export function ProjectsPageContent() {
  const currentUser = useAuthStore((state) => state.user);
  const isAuthChecked = useAuthStore((state) => state.isAuthChecked);

  if (!isAuthChecked || !currentUser?.id) {
    return null;
  }

  if (currentUser.role !== "Admin") {
    return null;
  }

  return <ProjectCatalogSection />;
}
