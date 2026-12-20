import type { EmployeeInputField } from "./EmployeeInputField.types";
import type { EmployeeSelectField } from "./EmployeeSelectField.types";
import { EmployeeFormInputFieldName } from "./employee-form-input-field-name.enum";

export type EmployeeFormFieldWithoutPassword =
  | (Omit<EmployeeInputField, "name"> & {
      name: Exclude<EmployeeInputField["name"], EmployeeFormInputFieldName.Password>;
    })
  | EmployeeSelectField;
