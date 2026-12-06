"use client";

import type { ChangeEvent } from "react";

import { useTranslations } from "next-intl";

import { InputAdornment, TextField } from "@mui/material";
import { Search } from "@mui/icons-material";
import styles from "./EmployeeSearch.module.scss";
import { EmployeeSearchProps } from "../model/EmployeeSearchProps.types";

export default function EmployeeSearch({ value, onChange }: EmployeeSearchProps) {
  const t = useTranslations("Employees");

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  return (
    <TextField
      className={styles.search}
      size="small"
      value={value}
      onChange={handleChange}
      placeholder={t("searchPlaceholder")}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <Search />
            </InputAdornment>
          ),
        },
      }}
    />
  );
}
