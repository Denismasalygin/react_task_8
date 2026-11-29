"use client";

import { ProvidersProps } from "@/app/providers/ProvidersProps.types";
import ThemeInitializer from "./ThemeInitializer";

export default function Providers({ children }: ProvidersProps) {
    return (
        <>
            <ThemeInitializer />
            {children}
        </>
    );
}
