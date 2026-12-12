import type { SelectProps } from "@mui/material/Select";

export const selectMenuProps: NonNullable<SelectProps["MenuProps"]> = {
  slotProps: {
    paper: {
      sx: {
        backgroundColor: "var(--color-background)",
        backgroundImage: "none",
        color: "var(--color-text-primary)",
        border: "1px solid var(--color-border)",
        borderRadius: 0,

        "& .MuiMenuItem-root": {
          color: "var(--color-text-primary)",
        },

        "& .MuiMenuItem-root:hover": {
          backgroundColor: "var(--color-background-hover)",
        },

        "& .MuiMenuItem-root.Mui-selected": {
          backgroundColor: "var(--color-background-accent)",
        },

        "& .MuiMenuItem-root.Mui-selected:hover": {
          backgroundColor: "var(--color-background-hover)",
        },
      },
    },
  },
};
