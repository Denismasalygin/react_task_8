"use client";
import { StaffCatalog } from "@/shared/ui/StaffCatalog/StaffCatalog";
import {
  getDepartmentCatalog,
  createDepartment,
  updateDepartment,
  deleteDepartment,
} from "../api/departments.api";
const api = {
  load: getDepartmentCatalog,
  create: createDepartment,
  update: updateDepartment,
  remove: deleteDepartment,
};
export function DepartmentCatalogSection() {
  return <StaffCatalog entity="Department" api={api} />;
}
