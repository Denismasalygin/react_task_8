import { FormControlLabel, Switch } from "@mui/material";
import { ToggleSwitchProps } from "@/widgets/ToggleSwitch/ToggleSwitchProps.types";

export default function ToggleSwitch({
  label,
  checked,
  onChange,
  disabled = false,
}: ToggleSwitchProps) {
  return (
    <FormControlLabel
      label={label}
      control={
        <Switch
          checked={checked}
          disabled={disabled}
          onChange={(_, nextChecked) => onChange(nextChecked)}
        />
      }
    />
  );
}
