import { EmployeeRole } from "@/features/employees/model/employee-role.enum";
import { EmployeeFieldType } from "../model/employee-field-type.enum";
import { EmployeeFormInputFieldName } from "../model/employee-form-input-field-name.enum";
import { EmployeeFormSelectFieldName } from "../model/employee-form-select-field-name.enum";
import type { EmployeeFormField } from "../model/EmployeeFormField.types";
import type { GetEmployeeFormFieldsParams } from "../model/GetEmployeeFormFieldsParams.types";
import { EmployeeFormFieldWithoutPassword } from "@/widgets/employees-table/ui/EmployeeForm/model/EmployeeFormFieldWithoutPassword.types";

export function getEmployeeFormFields(
  params: GetEmployeeFormFieldsParams & { includePassword: true },
): EmployeeFormField[];

export function getEmployeeFormFields(
  params: GetEmployeeFormFieldsParams & { includePassword: false },
): EmployeeFormFieldWithoutPassword[];

export function getEmployeeFormFields({
  labels,
  departments,
  positions,
  isLoadingOptions,
  includePassword,
}: GetEmployeeFormFieldsParams): EmployeeFormField[] {
  const fields: EmployeeFormField[] = [
    {
      type: EmployeeFieldType.Input,
      name: EmployeeFormInputFieldName.Email,
      label: labels.email,
      inputType: EmployeeFormInputFieldName.Email,
      autoComplete: EmployeeFormInputFieldName.Email,
      required: true,
    },
    {
      type: EmployeeFieldType.Input,
      name: EmployeeFormInputFieldName.FirstName,
      label: labels.firstName,
      required: true,
    },
    {
      type: EmployeeFieldType.Input,
      name: EmployeeFormInputFieldName.LastName,
      label: labels.lastName,
      required: true,
    },
    {
      type: EmployeeFieldType.Select,
      name: EmployeeFormSelectFieldName.DepartmentId,
      label: labels.department,
      disabled: isLoadingOptions,
      options: [
        {
          value: "",
          label: labels.noDepartment,
        },
        ...departments.map((department) => ({
          value: department.id,
          label: department.name,
        })),
      ],
    },
    {
      type: EmployeeFieldType.Select,
      name: EmployeeFormSelectFieldName.PositionId,
      label: labels.position,
      disabled: isLoadingOptions,
      options: [
        {
          value: "",
          label: labels.noPosition,
        },
        ...positions.map((position) => ({
          value: position.id,
          label: position.name,
        })),
      ],
    },
    {
      type: EmployeeFieldType.Select,
      name: EmployeeFormSelectFieldName.Role,
      label: labels.role,
      required: true,
      options: [
        {
          value: EmployeeRole.Employee,
          label: labels.employeeRole,
        },
        {
          value: EmployeeRole.Admin,
          label: labels.adminRole,
        },
      ],
    },
  ];

  if (includePassword) {
    fields.splice(1, 0, {
      type: EmployeeFieldType.Input,
      name: EmployeeFormInputFieldName.Password,
      label: labels.password,
      inputType: "password",
      autoComplete: "new-password",
      required: true,
    });
  }

  return fields;
}
