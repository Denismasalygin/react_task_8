import { getTranslations, setRequestLocale } from "next-intl/server";
import type { LocalePageProps } from "../types/next.types";

export default async function LanguagesPage({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Navigation");

  return (
    <main>
      <h1>{t("languages")}</h1>
    </main>
  );
}
