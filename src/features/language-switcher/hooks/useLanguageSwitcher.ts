"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/i18n/locale.enum";
import { NEXT_LOCALE } from "@/i18n/next-locale";

export default function useLanguageSwitcher() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();

  const handleToggle = () => {
    router.replace(pathname, {
      locale: NEXT_LOCALE[locale],
    });
  };

  return {
    locale,
    handleToggle,
  };
}
