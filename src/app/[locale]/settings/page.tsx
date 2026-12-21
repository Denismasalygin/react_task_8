import { setRequestLocale } from "next-intl/server";
import type { LocalePageProps } from "../types/next.types";
import { SettingsPageContent } from "@/features/settings/ui/SettingsPageContent";

export default async function SettingsPage({ params }: LocalePageProps) {
  const { locale } = await params;

  setRequestLocale(locale);

  return <SettingsPageContent />;
}
