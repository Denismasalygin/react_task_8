import type { User } from "@/entities/user/model/user.types";

export type EmployeeProfile = NonNullable<User["profile"]>;
