import type { User } from "@/entities/user/model/user.type";

export type EmployeeProfile = NonNullable<User["profile"]>;
