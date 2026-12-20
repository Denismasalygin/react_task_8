import type { useProfileData } from "./useProfileData";

export interface ProfileEditFormProps {
  userId: string;
  isEditable: boolean;
  profile: ReturnType<typeof useProfileData>;
}

export interface UpdateProfileRequest {
  first_name: string;
  last_name: string;
}

export interface UpdateProfileResponse {
  first_name: string;
  last_name: string;
  full_name: string;
  avatar: string | null;
}

export interface ProfileEditData {
  firstName: string;
  lastName: string;
}

export interface ProfileEditState extends ProfileEditData {
  department: string;
  position: string;
  avatar: string | null;
  avatarError: string;
  saveError: string;
  isSaving: boolean;
}
