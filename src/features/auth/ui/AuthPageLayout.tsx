import clsx from "clsx";
import { Link } from "@/i18n/navigation";

import { useAuthTexts } from "../model/auth-texts";
import styles from "./AuthPageLayout.module.css";
import type { AuthPageLayoutProps } from "./AuthPageLayout.type";

export function AuthPageLayout({
  activeTab,
  title,
  subtitle,
  children,
  showTabs = true,
}: AuthPageLayoutProps) {
  const t = useAuthTexts();
  return (
    <div className={styles.page} data-auth-page>
      {showTabs && (
        <header className={styles.header}>
          <nav className={styles.tabs}>
            <Link
              href="/auth/login"
              className={clsx(styles.tab, {
                [styles.activeTab]: activeTab === "login",
              })}
              aria-current={activeTab === "login" ? "page" : undefined}
            >
              {t("authTabs.login")}
            </Link>

            <Link
              href="/auth/signup"
              className={clsx(styles.tab, {
                [styles.activeTab]: activeTab === "signup",
              })}
              aria-current={activeTab === "signup" ? "page" : undefined}
            >
              {t("authTabs.signup")}
            </Link>
          </nav>
        </header>
      )}

      <main className={styles.main}>
        <section className={styles.authLayout}>
          <div className={styles.heading}>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.subtitle}>{subtitle}</p>
          </div>

          {children}
        </section>
      </main>
    </div>
  );
}
