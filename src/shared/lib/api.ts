import { API_BASE_URL } from "@/shared/lib/apiConfig";
import { refreshAccessToken } from "@/shared/lib/refreshAccessToken";

export async function apiFetch(endpoint: string, options: RequestInit = {}): Promise<Response> {
  const request = () =>
    fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      credentials: "include",
    });

  const response = await request();

  if (response.status !== 401 || endpoint === "/auth/refresh") {
    return response;
  }

  const refreshed = await refreshAccessToken();

  if (!refreshed) {
    return response;
  }

  return request();
}
