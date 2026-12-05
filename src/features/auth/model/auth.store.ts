import { create } from "zustand";

import type { AuthState } from "./auth.store.types";

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isAuthChecked: false,

  setUser: (user) =>
    set({
      user,
      isAuthenticated: true,
      isAuthChecked: true,
    }),

  logout: () =>
    set({
      user: null,
      isAuthenticated: false,
      isAuthChecked: true,
    }),

  setAuthChecked: (value) => set({ isAuthChecked: value }),
}));
