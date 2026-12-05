export const USER_ROLE = {
    Admin: "Admin",
    Employee: "Employee",
} as const;

export type UserRole = (typeof USER_ROLE)[keyof typeof USER_ROLE];
