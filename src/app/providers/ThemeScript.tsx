import { themeInitScript } from "./themeInitScript";

export default function ThemeScript() {
  return (
    <script
      id="theme-init"
      dangerouslySetInnerHTML={{
        __html: themeInitScript,
      }}
    />
  );
}
