import { setRequestLocale } from "next-intl/server";

import type { LocalePageProps } from "../types/next.types";

import { DepartmentCatalogSection } from "@/features/departments/ui/departmentCatalogSection";

export default async function DepartmentsPage({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <DepartmentCatalogSection />;
}
