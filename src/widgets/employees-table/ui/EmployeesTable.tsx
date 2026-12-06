"use client";

import { useState } from "react";
import type { MouseEvent } from "react";
import { useTranslations } from "next-intl";
import {
  Box,
  CircularProgress,
  Menu,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
} from "@mui/material";
import { DeleteOutlined, EditOutlined } from "@mui/icons-material";
import { useAuthStore } from "@/features/auth/model/auth.store";
import { EmployeeRole } from "@/features/employees/model/employee-role.enum";
import { EmployeeSortField } from "@/features/employees/model/employee-sort-field.enum";
import type { Employee } from "@/features/employees/model/types/employee.types";
import { useEmployeesTable } from "../hooks/useEmployeesTable";
import { isEmployeeSortField } from "../utils/isEmployeeSortField";
import type { EmployeesTableProps } from "../model/EmployeesTableProps.types";
import EmployeeSearch from "./EmployeeSearch";
import EmployeeAddButton from "./EmployeeAddButton";
import EmployeeLoadError from "./EmployeeLoadError";
import EmployeeSortLabel from "./EmployeeSortLabel";
import EmployeePlaceholderRows from "./EmployeePlaceholderRows";
import EmployeeTableRows from "./EmployeeTableRows";
import styles from "./EmployeesTable.module.scss";
import rowStyles from "./EmployeeTableRow.module.scss";

export default function EmployeesTable({
  onAddEmployee,
  onEditEmployee,
  onDeleteEmployee,
  onViewEmployee,
}: EmployeesTableProps) {
  const t = useTranslations("Employees");
  const user = useAuthStore((state) => state.user);
  const isAdmin = user?.role === EmployeeRole.Admin;

  const {
    employees,
    pagination,

    searchInput,
    handleSearchChange,

    sortBy,
    order,
    handleSort,

    page,
    rowsPerPage,
    handlePageChange,
    handleRowsPerPageChange,

    loading,
    error,
    handleRetry,
  } = useEmployeesTable();
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  const handleOpenMenu = (event: MouseEvent<HTMLElement>, employee: Employee) => {
    setMenuAnchor(event.currentTarget);
    setSelectedEmployee(employee);
  };

  const handleCloseMenu = () => {
    setMenuAnchor(null);
  };

  const handleEdit = () => {
    if (!selectedEmployee) return;

    onEditEmployee(selectedEmployee);
    handleCloseMenu();
  };

  const handleDelete = () => {
    if (!selectedEmployee) return;

    onDeleteEmployee(selectedEmployee);
    handleCloseMenu();
  };

  const handleSortClick = (event: MouseEvent<HTMLElement>) => {
    const field = event.currentTarget.dataset.sortField;
    if (!field || !isEmployeeSortField(field)) return;
    handleSort(field);
  };

  const renderSortLabel = (label: string, field: EmployeeSortField) => (
    <EmployeeSortLabel
      label={label}
      field={field}
      sortBy={sortBy}
      order={order}
      onSortClick={handleSortClick}
    />
  );

  return (
    <Box className={styles.container}>
      <Box className={styles.toolbar}>
        <EmployeeSearch value={searchInput} onChange={handleSearchChange} />
        <EmployeeAddButton isAdmin={isAdmin} onClick={onAddEmployee} />
      </Box>

      {error && <EmployeeLoadError message={error} onRetry={handleRetry} />}

      <Paper variant="outlined" className={styles.paper}>
        <TableContainer className={styles.tableContainer}>
          <Table className={styles.table}>
            <colgroup>
              <col className={styles.avatarColumn} />
              <col className={styles.firstNameColumn} />
              <col className={styles.lastNameColumn} />
              <col className={styles.emailColumn} />
              <col className={styles.departmentColumn} />
              <col className={styles.positionColumn} />
              <col className={styles.actionsColumn} />
            </colgroup>

            <TableHead>
              <TableRow>
                <TableCell className={rowStyles.avatarCell} aria-label={t("avatar")} />

                <TableCell>
                  {renderSortLabel(t("firstName"), EmployeeSortField.FirstName)}
                </TableCell>

                <TableCell>{renderSortLabel(t("lastName"), EmployeeSortField.LastName)}</TableCell>

                <TableCell>{renderSortLabel(t("email"), EmployeeSortField.Email)}</TableCell>

                <TableCell>
                  {renderSortLabel(t("department"), EmployeeSortField.Department)}
                </TableCell>

                <TableCell>{renderSortLabel(t("position"), EmployeeSortField.Position)}</TableCell>

                <TableCell className={rowStyles.actionsCell} aria-label={t("actions")} />
              </TableRow>
            </TableHead>

            <TableBody>
              {employees.length === 0 && loading ? (
                <EmployeePlaceholderRows count={rowsPerPage} />
              ) : error && employees.length === 0 ? (
                <TableRow className={styles.statusRow}>
                  <TableCell
                    colSpan={7}
                    className={styles.statusCell}
                    sx={{ height: rowsPerPage * 56, padding: 0 }}
                  >
                    <Box className={styles.statusContent}>{t("loadError")}</Box>
                  </TableCell>
                </TableRow>
              ) : employees.length === 0 ? (
                <TableRow className={styles.statusRow}>
                  <TableCell
                    colSpan={7}
                    className={styles.statusCell}
                    sx={{ height: rowsPerPage * 56, padding: 0 }}
                  >
                    <Box className={styles.statusContent}>{t("empty")}</Box>
                  </TableCell>
                </TableRow>
              ) : (
                <>
                  <EmployeeTableRows
                    employees={employees}
                    currentUserId={user?.id}
                    isAdmin={isAdmin}
                    onOpenMenu={handleOpenMenu}
                    onViewEmployee={onViewEmployee}
                  />

                  <EmployeePlaceholderRows count={rowsPerPage - employees.length} />
                </>
              )}
            </TableBody>
          </Table>

          {loading && (
            <Box className={styles.loadingOverlay} role="status">
              <CircularProgress size={28} />
            </Box>
          )}
        </TableContainer>

        <TablePagination
          component="div"
          count={pagination.total}
          page={page}
          rowsPerPage={rowsPerPage}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleRowsPerPageChange}
          rowsPerPageOptions={[5, 10, 25, 50]}
          labelRowsPerPage={t("rowsPerPage")}
          className={styles.pagination}
        />
      </Paper>

      <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={handleCloseMenu}>
        <MenuItem onClick={handleEdit}>
          <EditOutlined fontSize="small" />

          <Box component="span" className={styles.menuItemText}>
            {isAdmin ? t("edit") : t("editProfile")}
          </Box>
        </MenuItem>

        {isAdmin && selectedEmployee?.id !== user?.id && (
          <MenuItem onClick={handleDelete}>
            <DeleteOutlined fontSize="small" />

            <Box component="span" className={styles.menuItemText}>
              {t("delete")}
            </Box>
          </MenuItem>
        )}
      </Menu>
    </Box>
  );
}
