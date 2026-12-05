
import type { User } from "@/entities/user/model/user.types";

export interface EmployeeRelation {
    id: string;
    name: string;
}

export type EmployeeProfile = NonNullable<User["profile"]>;

export interface Employee {
    id: string;
    email: string;
    role: string;
    created_at: string;
    department: EmployeeRelation | null;
    position: EmployeeRelation | null;
    profile: EmployeeProfile | null;
}
