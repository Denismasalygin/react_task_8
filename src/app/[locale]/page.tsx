import { redirect } from "next/navigation";
import type { LocalePageProps } from "./types/next.types";

export default async function HomePage({ params }: LocalePageProps) {
  const { locale } = await params;

  redirect(`/${locale}/employees`);
}
