import type { EmployeeRelation } from "@/features/employees/model/types/EmployeeRelation.types";
import { EmployeeFormFieldLabels } from "@/widgets/employees-table/ui/EmployeeForm/model/EmployeeFormFieldLabels.types";

export interface GetEmployeeFormFieldsParams {
  labels: EmployeeFormFieldLabels;
  departments: EmployeeRelation[];
  positions: EmployeeRelation[];
  isLoadingOptions: boolean;
  includePassword: boolean;
}
