const API_BASE_URL = "http://localhost:3001/api";
const AUTH_URL = `${API_BASE_URL}/auth`;

let refreshPromise: Promise<boolean> | null = null;

async function refreshAccessToken(): Promise<boolean> {
  if (!refreshPromise) {
    refreshPromise = fetch(`${AUTH_URL}/refresh`, {
      method: "POST",
      credentials: "include",
    })
      .then((response) => response.ok)
      .catch(() => false)
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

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
