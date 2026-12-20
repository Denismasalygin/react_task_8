import { getTranslations, setRequestLocale } from "next-intl/server";
import type { LocalePageProps } from "../types/next.type";
import EmployeesTableContainer from "@/widgets/employees-table/ui/EmployeesTableContainer/EmployeesTableContainer";

import styles from "./page.module.scss";

export default async function EmployeesPage({ params }: LocalePageProps) {
  const { locale } = await params;

  setRequestLocale(locale);

  const t = await getTranslations("Navigation");

  return (
    <main className={styles.main}>
      <h1 className="pageTitle">{t("employees")}</h1>
      <EmployeesTableContainer />
    </main>
  );
}
