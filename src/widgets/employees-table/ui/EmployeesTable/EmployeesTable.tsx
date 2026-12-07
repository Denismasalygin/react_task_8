"use client";

import { useState } from "react";
import type { MouseEvent } from "react";
import { useTranslations } from "next-intl";
import {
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

  return (
    <Box className={styles.container}>
      <Box className={styles.toolbar}>
        <EmployeeSearch value={searchInput} onChange={handleSearchChange} />
        <EmployeeAddButton isAdmin={isAdmin} onClick={onAddEmployee} />
      </Box>

      {error && <EmployeeLoadError message={error} onRetry={handleRetry} />}

      <Paper variant="outlined" className={styles.paper}>
        <TableContainer className={styles.tableContainer} data-testid="employees-table-container">
          <Table className={styles.table}>
            <EmployeeTableHead sortBy={sortBy} order={order} onSortClick={handleSortClick} />

            <TableBody>
              {employees.length === 0 && loading ? (
                <EmployeePlaceholderRows count={rowsPerPage} />
              ) : error && employees.length === 0 ? (
                <EmployeeTableStatusRow message={t("loadError")} height={rowsPerPage * 56} />
              ) : employees.length === 0 ? (
                <EmployeeTableStatusRow message={t("empty")} height={rowsPerPage * 56} />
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

      <EmployeeActionsMenu
        anchorEl={menuAnchor}
        isAdmin={isAdmin}
        canDelete={isAdmin && selectedEmployee?.id !== user?.id}
        onClose={handleCloseMenu}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </Box>
  );
}
