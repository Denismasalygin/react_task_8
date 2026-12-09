import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function getLocaleMetadata(locale: string): Promise<Metadata> {
  const t = await getTranslations({
    locale,
    namespace: "Metadata",
  });

  return {
    title: t("title"),
    description: t("description"),
  };
}
