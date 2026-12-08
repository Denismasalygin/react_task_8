import type { User } from "@/entities/user/model/user.types";

export interface AuthResponse {
  user: User;
}
