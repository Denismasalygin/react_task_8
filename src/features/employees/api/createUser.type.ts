import type { User } from "@/entities/user/model/user.type";

export interface CreateUserData {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  role: "Employee" | "Admin";
  department_id?: string | null;
  position_id?: string | null;
}

export interface CreateUserResponse {
  user: User;
}
