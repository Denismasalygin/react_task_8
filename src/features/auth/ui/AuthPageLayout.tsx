import type { ReactNode } from "react";
import Link from "next/link";

import { authTabs } from "../model/auth-texts";
import styles from "./AuthPageLayout.module.css";

interface AuthPageLayoutProps {
  activeTab: "login" | "signup";
  title: string;
  subtitle: string;
  children: ReactNode;
  showTabs?: boolean;
}

export function AuthPageLayout({
  activeTab,
  title,
  subtitle,
  children,
  showTabs = true,
}: AuthPageLayoutProps) {
  return (
    <div className={styles.page}>
      {showTabs && (
        <header className={styles.header}>
          <nav className={styles.tabs}>
            <Link
              href="/auth/login"
              className={`${styles.tab} ${activeTab === "login" ? styles.activeTab : ""}`}
              aria-current={activeTab === "login" ? "page" : undefined}
            >
              {authTabs.login}
            </Link>

            <Link
              href="/auth/signup"
              className={`${styles.tab} ${activeTab === "signup" ? styles.activeTab : ""}`}
              aria-current={activeTab === "signup" ? "page" : undefined}
            >
              {authTabs.signup}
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
