import { setRequestLocale } from "next-intl/server";
import type { LocalePageProps } from "../types/next.types";
import { ProjectsPageContent } from "@/features/projects/ui/projectsPageContent";

export default async function ProjectsPage({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <ProjectsPageContent />;
}
