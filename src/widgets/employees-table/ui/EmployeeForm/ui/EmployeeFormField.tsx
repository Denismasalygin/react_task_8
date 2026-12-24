import { MenuItem, TextField } from "@mui/material";
import { Controller } from "react-hook-form";
import type { FieldValues, Path } from "react-hook-form";
import { EmployeeFieldType } from "../model/employee-field-type.enum";
import type { EmployeeFormField } from "../model/EmployeeFormField.types";
import type { EmployeeFormFieldProps } from "../model/EmployeeFormFieldProps.types";
import { selectMenuProps } from "../config/selectMenuProps";

export default function EmployeeFormField<
  TFieldValues extends FieldValues,
  TConfig extends EmployeeFormField = EmployeeFormField,
>({ config, register, control, errors }: EmployeeFormFieldProps<TFieldValues, TConfig>) {
  const fieldName = config.name as Path<TFieldValues>;
  const fieldError = errors[fieldName];
  const errorMessage = fieldError?.message;

  const commonProps = {
    label: config.label,
    fullWidth: true,
    variant: "outlined" as const,
    required: config.required,
    error: Boolean(fieldError),
    helperText: typeof errorMessage === "string" ? errorMessage : undefined,
  };

  if (config.type === EmployeeFieldType.Input) {
    return (
      <TextField
        {...commonProps}
        {...register(fieldName)}
        type={config.inputType ?? "text"}
        autoComplete={config.autoComplete}
      />
    );
  }

  return (
    <Controller<TFieldValues, Path<TFieldValues>>
      name={fieldName}
      control={control}
      render={({ field }) => (
        <TextField
          {...commonProps}
          {...field}
          select
          disabled={config.disabled || config.options.every((option) => option.value === "")}
          slotProps={{
            inputLabel: { shrink: true },
            select: {
              displayEmpty: true,
              MenuProps: selectMenuProps,
            },
          }}
        >
          {config.options.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>
      )}
    />
  );
}
