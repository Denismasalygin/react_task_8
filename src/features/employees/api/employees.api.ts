import type { Employee } from "../model/types/employee.types";
import { apiFetch } from "@/shared/lib/api";

import type {
    GetEmployeesParams,
    GetEmployeesResponse,
} from "../model/types/employees-query.types";

export async function getEmployees(
    params: GetEmployeesParams,
): Promise<GetEmployeesResponse> {
    const searchParams = new URLSearchParams();

    if (params.search?.trim()) {
        searchParams.set("search", params.search.trim());
    }

    if (params.sortBy) {
        searchParams.set("sortBy", params.sortBy);
    }

    if (params.order) {
        searchParams.set("order", params.order);
    }

    searchParams.set("page", String(params.page));
    searchParams.set("limit", String(params.limit));

    const response = await apiFetch(
        `/users?${searchParams.toString()}`,
    );

    if (!response.ok) {
        throw new Error("Failed to fetch employees");
    }

    return response.json();
}

export interface CreateEmployeeInput {
    email: string;
    password: string;
    first_name: string;
    last_name: string;
    department_id: string | null;
    position_id: string | null;
    role: "Admin" | "Employee";
}

export interface UpdateEmployeeInput {
    email?: string;
    password?: string;
    first_name?: string;
    last_name?: string;
    department_id?: string | null;
    position_id?: string | null;
    role?: "Admin" | "Employee";
}

interface EmployeeResponse {
    user: Employee;
}

export async function createEmployee(
    data: CreateEmployeeInput,
): Promise<Employee> {
    const response = await apiFetch("/users", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        throw new Error("Failed to create employee");
    }

    const result: EmployeeResponse = await response.json();

    return result.user;
}

export async function updateEmployee(
    id: string,
    data: UpdateEmployeeInput,
): Promise<Employee> {
    const response = await apiFetch(`/users/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        throw new Error("Failed to update employee");
    }

    const result: EmployeeResponse = await response.json();

    return result.user;
}

export async function deleteEmployee(id: string): Promise<void> {
    const response = await apiFetch(`/users/${encodeURIComponent(id)}`, {
        method: "DELETE",
    });

    if (!response.ok) {
        throw new Error("Failed to delete employee");
    }
}
