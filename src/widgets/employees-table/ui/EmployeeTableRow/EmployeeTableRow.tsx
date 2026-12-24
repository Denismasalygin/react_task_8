"use client";

import type { MouseEvent } from "react";
import { Avatar, IconButton, TableCell, TableRow, Tooltip } from "@mui/material";
import { ChevronRight, MoreVert } from "@mui/icons-material";
import { getAvatarUrl } from "@/shared/lib/getAvatarUrl";
import { useTranslations } from "next-intl";
import type { EmployeeTableRowProps } from "../../model/EmployeeTableRowProps.types";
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

  const handleOpenMenu = (event: MouseEvent<HTMLElement>) => {
    onOpenMenu(event, employee);
  };

  const handleViewEmployee = () => {
    onViewEmployee(employee);
  };

  return (
    <TableRow hover>
      <TableCell className={styles.avatarCell}>
        <Avatar
          src={getAvatarUrl(employee.profile?.avatar ?? null) ?? undefined}
          alt={getEmployeeName()}
        >
          {getEmployeeInitials()}
        </Avatar>
      </TableCell>

      <TableCell>{employee.profile?.first_name || "—"}</TableCell>

      <TableCell className={styles.desktopColumn}>{employee.profile?.last_name || "—"}</TableCell>

      <TableCell className={styles.desktopColumn}>{employee.email}</TableCell>

      <TableCell>{employee.department?.name || "—"}</TableCell>

      <TableCell>{employee.position?.name || "—"}</TableCell>

      <TableCell className={styles.actionsCell}>
        {canManage ? (
          <Tooltip title={t("actions")}>
            <IconButton aria-label={t("actions")} onClick={handleOpenMenu} size="small">
              <MoreVert />
            </IconButton>
          </Tooltip>
        ) : (
          <Tooltip title={t("viewDetails")}>
            <IconButton aria-label={t("viewDetails")} onClick={handleViewEmployee} size="small">
              <ChevronRight />
            </IconButton>
          </Tooltip>
        )}
      </TableCell>
    </TableRow>
  );
}
