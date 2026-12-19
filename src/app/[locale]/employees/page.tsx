import { getTranslations, setRequestLocale } from "next-intl/server";
import type { LocalePageProps } from "../types/next.type";
import ThemeSwitch from "@/features/theme-switcher/ui/ThemeSwitch";
import EmployeesTable from "@/widgets/employees-table/ui/EmployeesTable/EmployeesTable";

export default async function EmployeesPage({ params }: LocalePageProps) {
  const { locale } = await params;

  setRequestLocale(locale);

  const t = await getTranslations("Navigation");

  return (
    <main>
      <h1 className="pageTitle">{t("employees")}</h1>
      <div data-theme-control>
        <ThemeSwitch />
      </div>
      <EmployeesTable />
    </main>
  );
}
