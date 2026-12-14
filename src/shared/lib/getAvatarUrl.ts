import { API_BASE_URL } from "./apiConfig";

const BACKEND_BASE_URL = API_BASE_URL.replace(/\/api\/?$/, "");

export function getAvatarUrl(avatar: string | null): string | null {
  if (!avatar) return null;

  if (
    avatar.startsWith("http://") ||
    avatar.startsWith("https://") ||
    avatar.startsWith("blob:") ||
    avatar.startsWith("data:")
  ) {
    return avatar;
  }

  return `${BACKEND_BASE_URL}${avatar.startsWith("/") ? "" : "/"}${avatar}`;
}
