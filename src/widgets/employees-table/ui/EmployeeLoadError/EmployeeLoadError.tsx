"use client";

import { Alert, Button } from "@mui/material";
import { useTranslations } from "next-intl";
import type { EmployeeLoadErrorProps } from "../../model/EmployeeLoadErrorProps.types";
import styles from "./EmployeeLoadError.module.scss";

export default function EmployeeLoadError({ message, onRetry }: EmployeeLoadErrorProps) {
  const t = useTranslations("Employees");

  return (
    <Alert
      severity="error"
      action={
        <Button color="inherit" size="small" onClick={onRetry}>
          {t("retry")}
        </Button>
      }
      className={styles.alert}
    >
      {message}
    </Alert>
  );
}
