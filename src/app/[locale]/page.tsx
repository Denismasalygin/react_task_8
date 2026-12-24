import { redirect } from "@/i18n/navigation";
import { APP_ROUTES } from "@/shared/constants/app-routes";
import type { LocalePageProps } from "./types/next.type";

export default async function HomePage({ params }: LocalePageProps) {
  const { locale } = await params;

  redirect({
    href: APP_ROUTES.employees,
    locale,
  });
}
