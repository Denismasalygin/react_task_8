"use client";

import { Fragment } from "react";

import { navigationLinks, adminNavigationLinks } from "../../../config/navigation";
import SidebarItem from "../../SidebarItem";
import sidebarStyles from "../../Sidebar.module.scss";
import separatorStyles from "./Navigation.module.scss";

import { NavigationProps } from "./NavigationProps.types";
import { useAuthStore } from "@/features/auth/model/auth.store";

export default function Navigation({ collapsed }: NavigationProps) {
  const user = useAuthStore((state) => state.user);
  const isAdmin = user?.role === "Admin";

  const links = isAdmin ? adminNavigationLinks : navigationLinks;

  return (
    <nav className={sidebarStyles.navigation}>
      {Object.entries(links).map(([key, item]) => (
        <Fragment key={key}>
          {isAdmin && key === "departments" && (
            <div className={separatorStyles.separator} aria-hidden="true" />
          )}

          <SidebarItem item={item} translationKey={key} collapsed={collapsed} />
        </Fragment>
      ))}
    </nav>
  );
}
