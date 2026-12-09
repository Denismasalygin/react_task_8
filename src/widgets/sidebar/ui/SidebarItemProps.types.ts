import type { NavigationLink } from "../config/navigationLink.types";

export interface SidebarItemProps {
  item: NavigationLink;
  translationKey: string;
  collapsed: boolean;
}
