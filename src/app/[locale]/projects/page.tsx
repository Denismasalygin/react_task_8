import { setRequestLocale } from "next-intl/server";
import type { LocalePageProps } from "../types/next.type";
import { ProjectsPageContent } from "@/features/projects/ui/projectsPageContent";

export default async function ProjectsPage({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <ProjectsPageContent />;
}
