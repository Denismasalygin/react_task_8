import { getTranslations, setRequestLocale } from "next-intl/server";
import type { LocalePageProps } from "../types/next.types";
import { SkillsSection } from "@/features/skills/ui/skillsSection";

export default async function SkillsPage({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <SkillsSection isEditable={true} />;
}
