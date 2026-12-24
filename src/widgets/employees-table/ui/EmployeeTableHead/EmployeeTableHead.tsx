"use client";

import { useTranslations } from "next-intl";
import { TableCell, TableHead, TableRow } from "@mui/material";
import { EmployeeSortField } from "@/features/employees/model/employee-sort-field.enum";
import type { EmployeeTableHeadProps } from "../../model/EmployeeTableHeadProps.types";
import EmployeeSortLabel from "../EmployeeSortLabel/EmployeeSortLabel";
import styles from "../EmployeeTableRow/EmployeeTableRow.module.scss";

export default function EmployeeTableHead({ sortBy, order, onSortClick }: EmployeeTableHeadProps) {
  const t = useTranslations("Employees");

  return (
    <TableHead>
      <TableRow>
        <TableCell className={styles.avatarCell} aria-label={t("avatar")} />

        <TableCell>
          <EmployeeSortLabel
            label={t("firstName")}
            field={EmployeeSortField.FirstName}
            sortBy={sortBy}
            order={order}
            onSortClick={onSortClick}
          />
        </TableCell>

        <TableCell className={styles.desktopColumn}>
          <EmployeeSortLabel
            label={t("lastName")}
            field={EmployeeSortField.LastName}
            sortBy={sortBy}
            order={order}
            onSortClick={onSortClick}
          />
        </TableCell>

        <TableCell className={styles.desktopColumn}>
          <EmployeeSortLabel
            label={t("email")}
            field={EmployeeSortField.Email}
            sortBy={sortBy}
            order={order}
            onSortClick={onSortClick}
          />
        </TableCell>

        <TableCell>
          <EmployeeSortLabel
            label={t("department")}
            field={EmployeeSortField.Department}
            sortBy={sortBy}
            order={order}
            onSortClick={onSortClick}
          />
        </TableCell>

        <TableCell>
          <EmployeeSortLabel
            label={t("position")}
            field={EmployeeSortField.Position}
            sortBy={sortBy}
            order={order}
            onSortClick={onSortClick}
          />
        </TableCell>

        <TableCell className={styles.actionsCell} aria-label={t("actions")} />
      </TableRow>
    </TableHead>
  );
}
