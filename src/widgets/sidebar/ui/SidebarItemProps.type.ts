import type { NavigationLink } from "../config/navigationLink.type";

export interface SidebarItemProps {
  item: NavigationLink;
  translationKey: string;
  collapsed: boolean;
}
