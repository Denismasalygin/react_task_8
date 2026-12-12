import { setRequestLocale } from "next-intl/server";
import type { LocalePageProps } from "../types/next.types";
import { LanguagesSection } from "@/features/languages/ui/languagesSection";

export default async function LanguagesPage({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <LanguagesSection isEditable={true} />;
}
