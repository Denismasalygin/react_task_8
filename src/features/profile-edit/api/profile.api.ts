import { apiFetch } from "@/shared/lib/api";
import type { UpdateProfileResponse } from "../model/profileEdit.types";

interface CreateProfileRequest {
  first_name: string;
  last_name: string;
}

export async function createProfile(data: CreateProfileRequest): Promise<UpdateProfileResponse> {
  const response = await apiFetch("/profile", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to create profile");
  }

  return result.profile;
}

export async function updateProfile(data: FormData): Promise<UpdateProfileResponse> {
  const response = await apiFetch("/profile", {
    method: "PATCH",
    body: data,
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to update profile");
  }

  return result.profile;
}
