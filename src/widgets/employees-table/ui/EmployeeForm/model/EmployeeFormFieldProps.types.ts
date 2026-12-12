import type { Control, FieldErrors, FieldValues, UseFormRegister } from "react-hook-form";
import type { EmployeeFormField } from "./EmployeeFormField.types";

export interface EmployeeFormFieldProps<
  TFieldValues extends FieldValues,
  TConfig extends EmployeeFormField = EmployeeFormField,
> {
  config: TConfig;
  register: UseFormRegister<TFieldValues>;
  control: Control<TFieldValues>;
  errors: FieldErrors<TFieldValues>;
}
