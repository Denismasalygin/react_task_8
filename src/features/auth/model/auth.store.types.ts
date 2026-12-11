import type { User } from "@/entities/user/model/user.types";

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isAuthChecked: boolean;

  setUser: (user: User) => void;
  logout: () => void;
  setAuthChecked: (value: boolean) => void;
}
