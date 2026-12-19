import type { allowedSortFields } from "./users.service";
export type SortField = (typeof allowedSortFields)[number];
export type SortOrder = "asc" | "desc";
export interface GetUsersParams {
  search?: string;
  sortBy?: SortField;
  order?: SortOrder;
}
export interface CreateUserData {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  role: "Employee" | "Admin";
  department_id?: string | null;
  position_id?: string | null;
}
export interface UpdateUserData {
  email?: string;
  first_name?: string;
  last_name?: string;
  role?: "Employee" | "Admin";
  department_id?: string | null;
  position_id?: string | null;
}
