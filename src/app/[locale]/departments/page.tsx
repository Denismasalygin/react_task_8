import { setRequestLocale } from "next-intl/server";

import type { LocalePageProps } from "../types/next.type";

import { DepartmentCatalogSection } from "@/features/departments/ui/departmentCatalogSection";

export default async function DepartmentsPage({ params }: LocalePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <DepartmentCatalogSection />;
}
