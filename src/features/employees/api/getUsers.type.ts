import type { User } from "@/entities/user/model/user.type";

export interface GetUsersResponse {
  users: User[];
}

export interface GetUsersParams {
  search?: string;
}
