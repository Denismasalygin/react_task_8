"use client";

import { Button } from "@mui/material";
import { Add } from "@mui/icons-material";
import { useTranslations } from "next-intl";
import type { EmployeeAddButtonProps } from "../../model/EmployeeAddButtonProps.types";
import styles from "./EmployeeAddButton.module.scss";

export default function EmployeeAddButton({ isAdmin, onClick }: EmployeeAddButtonProps) {
  const t = useTranslations("Employees");

  if (!isAdmin) return null;

  return (
    <Button
      variant="text"
      disableRipple
      startIcon={<Add />}
      onClick={onClick}
      aria-label={t("addEmployee")}
      className={`catalogAction ${styles.addButton}`}
      data-testid="employee-add-button"
    >
      <span className={styles.label}>{t("addEmployee")}</span>
    </Button>
  );
}
