import type { ReactNode } from "react";

export interface AuthPageLayoutProps {
  activeTab: "login" | "signup";
  title: string;
  subtitle: string;
  children: ReactNode;
  showTabs?: boolean;
}
