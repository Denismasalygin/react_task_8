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
      className={styles.addButton}
      data-testid="employee-add-button"
    >
      {t("addEmployee")}
    </Button>
  );
}
