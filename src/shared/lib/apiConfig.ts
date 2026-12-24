export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api"
).replace(/\/$/, "");
export const AUTH_URL = `${API_BASE_URL}/auth`;
