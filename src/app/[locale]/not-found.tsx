import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import styles from "./not-found.module.scss";

export default function NotFound() {
  const t = useTranslations("NotFoundPage");

  return (
    <main className={styles.page}>
      <h1>{t("title")}</h1>
      <p>{t("description")}</p>

      <Link href="/employees" className={styles.homeLink}>
        {t("backHome")}
        <span aria-hidden="true">&rarr;</span>
      </Link>
    </main>
  );
}
