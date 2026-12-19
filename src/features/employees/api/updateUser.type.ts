import type { User } from "@/entities/user/model/user.type";

export interface UpdateUserData {
  email?: string;
  first_name?: string;
  last_name?: string;
  role?: "Employee" | "Admin";
  department_id?: string | null;
  position_id?: string | null;
}

export interface UpdateUserResponse {
  user: User;
}
