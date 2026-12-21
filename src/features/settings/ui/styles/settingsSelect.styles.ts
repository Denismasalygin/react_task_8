import type { SxProps, Theme } from "@mui/material";

export const SETTINGS_SELECT_WIDTH = "60%";

export const settingsSelectStyles: SxProps<Theme> = {
  color: "var(--color-text-primary)",
  backgroundColor: "var(--color-background)",

  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: "var(--color-border)",
  },

  "&:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: "var(--color-accent)",
  },

  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "var(--color-accent)",
  },

  "& .MuiSvgIcon-root": {
    color: "var(--color-text-secondary)",
  },
};

export const settingsSelectLabelStyles: SxProps<Theme> = {
  color: "var(--color-text-secondary)",

  "&.Mui-focused": {
    color: "var(--color-accent)",
  },
};

export const settingsSelectMenuStyles: SxProps<Theme> = {
  color: "var(--color-text-primary)",
  backgroundColor: "var(--color-background)",
  border: "1px solid var(--color-border)",

  "& .MuiMenuItem-root": {
    color: "var(--color-text-primary)",

    "&:hover": {
      backgroundColor: "var(--color-border)",
    },

    "&.Mui-selected": {
      backgroundColor: "var(--color-border)",

      "&:hover": {
        backgroundColor: "var(--color-border)",
      },
    },
  },
};
