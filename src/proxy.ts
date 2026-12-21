import createMiddleware from "next-intl/middleware";
import { hasLocale } from "next-intl";
import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_PREFERENCE_COOKIE, routing } from "@/i18n/routing";

const intl = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const preferred = request.cookies.get(LOCALE_PREFERENCE_COOKIE)?.value;

  if (
    hasLocale(routing.locales, preferred) &&
    !hasLocale(routing.locales, pathname.split("/")[1])
  ) {
    const url = request.nextUrl.clone();
    url.pathname = pathname === "/" ? `/${preferred}` : `/${preferred}${pathname}`;
    return NextResponse.redirect(url);
  }

  return intl(request);
}

export const config = {
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
