"use client";

import { TableCell, TableRow } from "@mui/material";
import type { EmployeePlaceholderRowsProps } from "../../model/EmployeePlaceholderRowsProps.types";
import styles from "./EmployeePlaceholderRows.module.scss";
import { EMPLOYEE_TABLE_COLUMN_COUNT } from "../../model/constants";

export default function EmployeePlaceholderRows({ count }: EmployeePlaceholderRowsProps) {
  const placeholderRows = Array.from({ length: count }, (_, index) => (
    <TableRow key={`placeholder-${index}`} className={styles.placeholderRow} aria-hidden="true">
      <TableCell colSpan={EMPLOYEE_TABLE_COLUMN_COUNT} />
    </TableRow>
  ));

  return <>{placeholderRows}</>;
}
