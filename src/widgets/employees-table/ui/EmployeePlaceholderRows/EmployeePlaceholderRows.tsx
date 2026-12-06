"use client";

import { TableCell, TableRow } from "@mui/material";
import type { EmployeePlaceholderRowsProps } from "../../model/EmployeePlaceholderRowsProps.types";
import styles from "./EmployeePlaceholderRows.module.scss";

export default function EmployeePlaceholderRows({ count }: EmployeePlaceholderRowsProps) {
  const placeholderRows = Array.from({ length: Math.max(count, 0) }, (_, index) => (
    <TableRow key={`placeholder-${index}`} className={styles.placeholderRow} aria-hidden="true">
      <TableCell colSpan={7} />
    </TableRow>
  ));

  return <>{placeholderRows}</>;
}
