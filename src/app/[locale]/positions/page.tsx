import { setRequestLocale } from "next-intl/server";
import type { LocalePageProps } from "../types/next.types";
import { PositionCatalogSection } from "@/features/positions/ui/positionCatalogSection";

export default async function PositionsPage({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <PositionCatalogSection />;
}
