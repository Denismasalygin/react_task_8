import { setRequestLocale } from "next-intl/server";
import type { LocalePageProps } from "../types/next.types";
import { SkillsPageContent } from "@/features/skills/ui/skillsPageContent";

export default async function SkillsPage({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <SkillsPageContent />;
}
