import { setRequestLocale } from "next-intl/server";
import type { LocalePageProps } from "../types/next.type";
import { PositionCatalogSection } from "@/features/positions/ui/positionCatalogSection";

export default async function PositionsPage({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <PositionCatalogSection />;
}
