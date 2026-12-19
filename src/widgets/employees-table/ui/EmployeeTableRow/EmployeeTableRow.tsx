"use client";

import { getAvatarUrl } from "@/shared/lib/getAvatarUrl";
import type { KeyboardEvent, MouseEvent } from "react";
import { Avatar, IconButton, TableCell, TableRow, Tooltip } from "@mui/material";
import { ChevronRight, MoreVert } from "@mui/icons-material";
import { useTranslations } from "next-intl";
import type { EmployeeTableRowProps } from "../../model/EmployeeTableRowProps.type";
import styles from "./EmployeeTableRow.module.scss";

export default function EmployeeTableRow({
  employee,
  canManage,
  onOpenMenu,
  onViewEmployee,
}: EmployeeTableRowProps) {
  const t = useTranslations("Employees");

  const getEmployeeName = () => {
    return employee.profile?.full_name || employee.email;
  };

  const getEmployeeInitials = () => {
    const firstName = employee.profile?.first_name?.[0] ?? "";
    const lastName = employee.profile?.last_name?.[0] ?? "";

    return `${firstName}${lastName}`.toUpperCase() || employee.email[0]?.toUpperCase() || "?";
  };

  const avatarUrl = getAvatarUrl(employee.profile?.avatar ?? null) ?? undefined;
  const handleOpenMenu = (event: MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    onOpenMenu(event, employee);
  };

  const handleViewEmployee = () => {
    onViewEmployee(employee);
  };

  const handleRowKeyDown = (event: KeyboardEvent<HTMLTableRowElement>) => {
    if (event.currentTarget !== event.target) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleViewEmployee();
    }
  };

  return (
    <TableRow
      hover
      className={styles.employee}
      onClick={handleViewEmployee}
      onKeyDown={handleRowKeyDown}
      tabIndex={0}
      sx={{ cursor: "pointer" }}
    >
      <TableCell className={styles.avatarCell}>
        <Avatar src={avatarUrl} alt={getEmployeeName()}>
          {getEmployeeInitials()}
        </Avatar>
      </TableCell>

      <TableCell className={employee.profile?.first_name ? undefined : styles.missingName}>
        {employee.profile?.first_name || "—"}
      </TableCell>

      <TableCell>{employee.profile?.last_name || "—"}</TableCell>

      <TableCell className={styles.email}>{employee.email}</TableCell>

      <TableCell data-label={t("department")}>{employee.department?.name || "—"}</TableCell>

      <TableCell data-label={t("position")}>{employee.position?.name || "—"}</TableCell>

      <TableCell className={styles.actionsCell}>
        {canManage ? (
          <Tooltip title={t("actions")}>
            <IconButton aria-label={t("actions")} onClick={handleOpenMenu} size="small">
              <MoreVert />
            </IconButton>
          </Tooltip>
        ) : (
          <Tooltip title={t("viewDetails")}>
            <IconButton
              aria-label={t("viewDetails")}
              onClick={(event) => {
                event.stopPropagation();
                handleViewEmployee();
              }}
              size="small"
            >
              <ChevronRight />
            </IconButton>
          </Tooltip>
        )}
      </TableCell>
    </TableRow>
  );
}
