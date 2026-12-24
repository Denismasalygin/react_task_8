import type { UserRole } from "../../constants/user-roles";

export type SortField =
  | "full_name"
  | "first_name"
  | "last_name"
  | "email"
  | "department"
  | "position"
  | "role"
  | "created_at";

export type SortOrder = "asc" | "desc";

export interface GetUsersParams {
  search?: string;
  sortBy?: SortField;
  order?: SortOrder;
  page?: number;
  limit?: number;
}

export interface CreateUserInput {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  department_id: string | null;
  position_id: string | null;
  role: UserRole;
}

export interface UpdateUserInput {
  email?: string;
  password?: string;
  first_name?: string;
  last_name?: string;
  department_id?: string | null;
  position_id?: string | null;
  role?: UserRole;
}

export interface UsersPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
