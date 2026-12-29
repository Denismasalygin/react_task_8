"use client";

import { Breadcrumbs, Link, MenuItem, TextField } from "@mui/material";
import { hasLocale, useLocale, useTranslations } from "next-intl";

import { useAuthStore } from "@/features/auth/model/auth.store";
import { useThemeStore } from "@/features/theme-switcher/model/theme.store";
import { Theme } from "@/features/theme-switcher/model/theme.type";
import { Link as LocalizedLink, useRouter } from "@/i18n/navigation";
import { LOCALE_PREFERENCE_COOKIE, routing } from "@/i18n/routing";
import { APP_ROUTES, getUserProfilePath } from "@/shared/constants/app-routes";

import styles from "./settingsPage.module.css";

export default function SettingsPage() {
  const t = useTranslations("Settings");
  const profileText = useTranslations("Profile");
  const locale = useLocale();
  const router = useRouter();
  const userId = useAuthStore((state) => state.user?.id);
  const preference = useThemeStore((state) => state.preference);
  const setTheme = useThemeStore((state) => state.setTheme);

  return (
    <main className={styles.page}>
      <Breadcrumbs
        separator="›"
        sx={{
          color: "var(--color-text-primary)",
          "& .MuiBreadcrumbs-separator": { color: "inherit" },
        }}
      >
        {userId && (
          <Link
            component={LocalizedLink}
            href={getUserProfilePath(userId)}
            color="inherit"
            underline="hover"
          >
            {profileText("tabs.profile")}
          </Link>
        )}

        <h1 className="pageTitle" aria-current="page">
          {t("title")}
        </h1>
      </Breadcrumbs>

      <div className={styles.fields}>
        <TextField
          id="settings-appearance"
          select
          fullWidth
          label={t("appearance")}
          value={preference}
          onChange={({ target: { value } }) => {
            if (value === "system" || value === Theme.Light || value === Theme.Dark) {
              setTheme(value);
            }
          }}
        >
          <MenuItem value="system">{t("system")}</MenuItem>
          <MenuItem value={Theme.Light}>{t("light")}</MenuItem>
          <MenuItem value={Theme.Dark}>{t("dark")}</MenuItem>
        </TextField>

        <TextField
          id="settings-language"
          select
          fullWidth
          label={t("language")}
          value={locale}
          onChange={({ target: { value } }) => {
            if (!hasLocale(routing.locales, value) || value === locale) return;
            document.cookie = `${LOCALE_PREFERENCE_COOKIE}=${value}; Path=/; Max-Age=31536000; SameSite=Lax`;
            router.replace(APP_ROUTES.settings, { locale: value });
          }}
        >
          {routing.locales.map((option) => (
            <MenuItem key={option} value={option}>
              {t(option)}
            </MenuItem>
          ))}
        </TextField>
      </div>
    </main>
  );
}
