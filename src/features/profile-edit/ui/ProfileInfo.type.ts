import type { EmployeeProfile } from "@/features/employees/api/getUserById.type";
import type { useProfileAvatar } from "../model/useProfileAvatar";
export interface ProfileInfoProps {
  profileUser: EmployeeProfile | null;
  firstName: string;
  lastName: string;
  avatar: string | null;
  avatarState: ReturnType<typeof useProfileAvatar>;
  isEditable: boolean;
  isOwnProfile: boolean;
  isLoggingOut: boolean;
  handleLogout: () => Promise<void>;
}
