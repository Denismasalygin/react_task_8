"use client";

import type { ProvidersProps } from "./ProvidersProps.types";
import ThemeInitializer from "./ThemeInitializer";

export default function Providers({ children }: ProvidersProps) {
  return (
    <>
      <ThemeInitializer />
      {children}
    </>
  );
}
