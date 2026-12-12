import { apiFetch } from "@/shared/lib/api";
import type { User } from "@/entities/user/model/user.types";

interface GetUsersResponse {
  users: User[];
}

interface GetUsersParams {
  search?: string;
}

export async function getUsers(params: GetUsersParams = {}): Promise<User[]> {
  const searchParams = new URLSearchParams();

  if (params.search?.trim()) {
    searchParams.set("search", params.search.trim());
  }

  const query = searchParams.toString();
  const endpoint = query ? `/users?${query}` : "/users";

  const response = await apiFetch(endpoint);

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  const data: GetUsersResponse = await response.json();

  return data.users;
}
