export interface UpdateProfileData {
  first_name?: string;
  last_name?: string;
  avatar?: string | null;
  department_id?: string | null;
  position_id?: string | null;
}

export interface CreateProfileData {
  first_name: string;
  last_name: string;
  avatar?: string | null;
}
