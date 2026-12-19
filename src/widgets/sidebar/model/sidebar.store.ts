import { create } from "zustand";
import { SidebarState } from "./SidebarState.type";

export const useSidebarStore = create<SidebarState>((set) => ({
  collapsed: false,

  toggleCollapsed: () =>
    set((state) => ({
      collapsed: !state.collapsed,
    })),
}));
