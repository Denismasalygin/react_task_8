"use client";

import type { ChangeEvent } from "react";
import { useTranslations } from "next-intl";
import { TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import type { EmployeeSearchProps } from "../../model/EmployeeSearchProps.types";
import styles from "./EmployeeSearch.module.scss";

export default function EmployeeSearch({ value, onChange }: EmployeeSearchProps) {
  const t = useTranslations("Employees");

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  return (
    <TextField
      className={styles.search}
      variant="outlined"
      size="small"
      fullWidth
      value={value}
      onChange={handleChange}
      placeholder={t("searchPlaceholder")}
      slotProps={{
        htmlInput: { "aria-label": t("searchPlaceholder") },
        input: { startAdornment: <SearchIcon aria-hidden="true" className={styles.icon} /> },
      }}
    />
  );
}
