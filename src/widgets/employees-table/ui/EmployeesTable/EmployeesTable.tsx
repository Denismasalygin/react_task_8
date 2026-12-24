"use client";

import { useState } from "react";
import type { MouseEvent } from "react";
import { useTranslations } from "next-intl";
import {
  Alert,
  Box,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableContainer,
  TablePagination,
} from "@mui/material";
import { useAuthStore } from "@/features/auth/model/auth.store";
import { EmployeeRole } from "@/features/employees/model/employee-role.enum";
import type { Employee } from "@/features/employees/model/types/employee.types";
import { useEmployeesTable } from "../../hooks/useEmployeesTable";
import { isEmployeeSortField } from "../../utils/isEmployeeSortField";
import type { EmployeesTableProps } from "../../model/EmployeesTableProps.types";
import EmployeeSearch from "../EmployeeSearch/EmployeeSearch";
import EmployeeAddButton from "../EmployeeAddButton/EmployeeAddButton";
import EmployeeLoadError from "../EmployeeLoadError/EmployeeLoadError";
import EmployeePlaceholderRows from "../EmployeePlaceholderRows/EmployeePlaceholderRows";
import EmployeeTableRows from "../EmployeeTableRow/EmployeeTableRows";
import styles from "./EmployeesTable.module.scss";
import EmployeeTableHead from "../EmployeeTableHead/EmployeeTableHead";
import EmployeeActionsMenu from "../EmployeeActionsMenu/EmployeeActionsMenu";
import EmployeeTableStatusRow from "../EmployeeTableStatusRow/EmployeeTableStatusRow";
import { EMPLOYEE_ROWS_PER_PAGE_OPTIONS } from "../../model/constants";

export default function EmployeesTable({
  onAddEmployee,
  onEditEmployee,
  onDeleteEmployee,
  onViewEmployee,
  refreshKey,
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
  } = useEmployeesTable(refreshKey);

  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [actionError, setActionError] = useState("");

  const handleOpenMenu = (event: MouseEvent<HTMLElement>, employee: Employee) => {
    setMenuAnchor(event.currentTarget);
    setSelectedEmployee(employee);
  };

  const handleCloseMenu = () => {
    setMenuAnchor(null);
  };

  const handleEdit = () => {
    if (!selectedEmployee) {
      setActionError(t("errors.employeeNotSelected"));
      return;
    }

    setActionError("");
    onEditEmployee(selectedEmployee);
    handleCloseMenu();
  };

  const handleDelete = () => {
    if (!selectedEmployee) {
      setActionError(t("errors.employeeNotSelected"));
      return;
    }

    setActionError("");
    onDeleteEmployee(selectedEmployee);
    handleCloseMenu();
  };

  const handleSortClick = (event: MouseEvent<HTMLElement>) => {
    const field = event.currentTarget.dataset.sortField;
    if (!field || !isEmployeeSortField(field)) return;
    handleSort(field);
  };

  const renderTableContent = () => {
    if (employees.length === 0 && loading) {
      return <EmployeePlaceholderRows count={rowsPerPage} />;
    }

    if (error && employees.length === 0) {
      return <EmployeeTableStatusRow message={t("loadError")} height={rowsPerPage * 56} />;
    }

    if (employees.length === 0) {
      return <EmployeeTableStatusRow message={t("empty")} height={rowsPerPage * 56} />;
    }

    return (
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
    );
  };

  return (
    <Box className={styles.container}>
      <Box className={styles.toolbar}>
        <EmployeeSearch value={searchInput} onChange={handleSearchChange} />
        <EmployeeAddButton isAdmin={isAdmin} onClick={onAddEmployee} />
      </Box>

      {actionError && (
        <Alert severity="error" onClose={() => setActionError("")}>
          {actionError}
        </Alert>
      )}

      {error && <EmployeeLoadError message={error} onRetry={handleRetry} />}

      <Paper variant="outlined" className={styles.paper}>
        <TableContainer className={styles.tableContainer} data-testid="employees-table-container">
          <Table className={styles.table} aria-busy={loading}>
            <EmployeeTableHead sortBy={sortBy} order={order} onSortClick={handleSortClick} />

            <TableBody>{renderTableContent()}</TableBody>
          </Table>

          {loading && employees.length === 0 && (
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
          rowsPerPageOptions={EMPLOYEE_ROWS_PER_PAGE_OPTIONS}
          labelRowsPerPage={t("rowsPerPage")}
          className={styles.pagination}
        />
      </Paper>

      <EmployeeActionsMenu
        anchorEl={menuAnchor}
        isAdmin={isAdmin}
        canDelete={isAdmin && selectedEmployee?.id !== user?.id}
        onClose={handleCloseMenu}
        onView={() => {
          if (selectedEmployee) onViewEmployee(selectedEmployee);
          handleCloseMenu();
        }}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </Box>
  );
}
