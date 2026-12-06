export interface ProfileEditFormProps {
  isEditable: boolean;
}

export interface ProfileEditData {
  firstName: string;
  lastName: string;
  department: string;
  position: string;
  avatar: string | null;
}

export interface ProfileEditState extends ProfileEditData {
  avatarError: string;
}
