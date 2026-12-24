export interface Department {
  id: string;
  name: string;
  created_at: string;
  _count: {
    users: number;
  };
}

export interface CreateDepartmentData {
  name: string;
}

export type UpdateDepartmentData = CreateDepartmentData;
