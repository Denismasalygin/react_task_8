import type { TextFieldProps } from "@mui/material/TextField";
import { EmployeeFieldType } from "./employee-field-type.enum";
import type { EmployeeFormFieldBase } from "./EmployeeFormFieldBase.types";
import type { EmployeeFormInputFieldName } from "./employee-form-input-field-name.enum";

export interface EmployeeInputField extends EmployeeFormFieldBase {
  type: EmployeeFieldType.Input;
  name: EmployeeFormInputFieldName;
  inputType?: TextFieldProps["type"];
  autoComplete?: TextFieldProps["autoComplete"];
}
