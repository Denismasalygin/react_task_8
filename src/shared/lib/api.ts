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

export async function apiRequest<T>(endpoint: string, options: ApiRequestOptions = {}): Promise<T> {
  const { body, ...requestOptions } = options;

  const headers = new Headers(requestOptions.headers);

  if (body !== undefined && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await apiFetch(endpoint, {
    ...requestOptions,
    headers,
    ...(body !== undefined && {
      body: JSON.stringify(body),
    }),
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}
