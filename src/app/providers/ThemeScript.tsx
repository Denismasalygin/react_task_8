import Script from "next/script";
import { themeInitScript } from "./themeInitScript";

export default function ThemeScript() {
  return (
    <Script
      id="theme-init"
      strategy="beforeInteractive"
      dangerouslySetInnerHTML={{
        __html: themeInitScript,
      }}
    />
  );
}
