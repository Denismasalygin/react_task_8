import type { User } from "@/entities/user/model/user.type";
import type { Department } from "@/features/employees/api/getDepartments.type";
import type { Position } from "@/features/employees/api/getPositions.type";
import type { EmployeeProfile } from "@/features/employees/api/getUserById.type";

export interface UseProfileSaveOptions {
  userId: string;
  isEditable: boolean;
  isOwnProfile: boolean;
  currentUser: User | null;
  profile: {
    profileUser: EmployeeProfile | null;
    departments: Department[];
    positions: Position[];
    loadProfile: () => Promise<void>;
  };
  form: {
    firstName: string;
    lastName: string;
    email: string;
    departmentId: string;
    positionId: string;
    avatarFile: File | null;
  };
  actions: {
    setUser: (user: User) => void;
    resetDraft: () => void;
    resetAvatar: () => void;
  };
}
