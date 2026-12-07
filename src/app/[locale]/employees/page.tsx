import { getTranslations, setRequestLocale } from "next-intl/server";
import type { LocalePageProps } from "../types/next.types";

import EmployeesTableContainer from "@/widgets/employees-table/ui/EmployeesTableContainer/EmployeesTableContainer";
import ThemeSwitch from "@/features/theme-switcher/ui/ThemeSwitch";
import styles from "./page.module.scss";

export default async function EmployeesPage({ params }: LocalePageProps) {
  const { locale } = await params;

  setRequestLocale(locale);

  const t = await getTranslations("Navigation");

  return (
    <main className={styles.main}>
      <ThemeSwitch />
      <h1>{t("employees")}</h1>

      <EmployeesTableContainer />
    </main>
  );
}
