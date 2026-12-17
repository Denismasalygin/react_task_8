import { setRequestLocale } from "next-intl/server";
import type { LocalePageProps } from "../types/next.types";
import { LanguagesPageContent } from "@/features/languages/ui/languagesPageContent";

export default async function LanguagesPage({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <LanguagesPageContent />;
}
