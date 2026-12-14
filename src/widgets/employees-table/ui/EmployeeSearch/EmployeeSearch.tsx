"use client";

import type { ChangeEvent } from "react";
import { useTranslations } from "next-intl";
import { InputAdornment, TextField } from "@mui/material";
import type { EmployeeSearchProps } from "../../model/EmployeeSearchProps.types";
import styles from "./EmployeeSearch.module.scss";
import SearchIcon from "@/shared/ui/icons/SearchIcon";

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
      value={value}
      onChange={handleChange}
      placeholder={t("searchPlaceholder")}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon aria-hidden="true" />
            </InputAdornment>
          ),
        },
      }}
    />
  );
}
