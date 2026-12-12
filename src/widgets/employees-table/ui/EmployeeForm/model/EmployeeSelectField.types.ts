import { EmployeeFieldType } from "./employee-field-type.enum";
import type { EmployeeFormFieldBase } from "./EmployeeFormFieldBase.types";
import type { EmployeeFormOption } from "./EmployeeFormOption.types";
import type { EmployeeFormSelectFieldName } from "./employee-form-select-field-name.enum";

export interface EmployeeSelectField extends EmployeeFormFieldBase {
  type: EmployeeFieldType.Select;
  name: EmployeeFormSelectFieldName;
  options: EmployeeFormOption[];
  disabled?: boolean;
}
