import type { UserRole } from "../../constants/user-roles";

export interface CreateUserInput {
    email: string;
    password: string;
    first_name: string;
    last_name: string;
    department_id: string | null;
    position_id: string | null;
    role: UserRole;
}

export interface UpdateUserInput {
    email?: string;
    password?: string;
    first_name?: string;
    last_name?: string;
    department_id?: string | null;
    position_id?: string | null;
    role?: UserRole;
}
