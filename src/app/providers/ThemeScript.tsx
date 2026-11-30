"use client";

import { themeInitScript } from "./themeInitScript";

export default function ThemeScript() {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{
        __html: themeInitScript,
      }}
    />
  );
}
