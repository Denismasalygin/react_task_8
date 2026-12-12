"use client";

import { useState } from "react";
import {
  Box,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableContainer,
  TableCell,
  TableRow,
} from "@mui/material";
import { useAuthStore } from "@/features/auth/model/auth.store";
import { EmployeeSortField } from "@/features/employees/model/employee-sort-field.types";
import type { User } from "@/entities/user/model/user.types";
import { useRouter } from "@/i18n/navigation";
import { useEmployeesTable } from "../../hooks/useEmployeesTable";
import EmployeeSearch from "../EmployeeSearch/EmployeeSearch";
import EmployeeTableHead from "../EmployeeTableHead/EmployeeTableHead";
import EmployeeTableRows from "../EmployeeTableRow/EmployeeTableRows";

export default function EmployeesTable() {
  const user = useAuthStore((state) => state.user);
  const isAdmin = user?.role === "Admin";
  const router = useRouter();

  const {
    employees,
    searchInput,
    handleSearchChange,
    sortBy,
    order,
    handleSort,
    loading,
    error,
    handleRetry,
  } = useEmployeesTable();

  const handleSortClick = (event: React.MouseEvent<HTMLElement>) => {
    const field = event.currentTarget.dataset.sortField;

    if (field && Object.values(EmployeeSortField).includes(field as EmployeeSortField)) {
      handleSort(field as EmployeeSortField);
    }
  };

  const handleViewEmployee = (employee: User) => {
    router.push(`/users/${employee.id}/profile`);
  };

  const handleOpenMenu = (_event: React.MouseEvent<HTMLElement>, _employee: User) => {
    // Меню действий добавим отдельно.
  };

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <EmployeeSearch value={searchInput} onChange={handleSearchChange} />
      </Box>

      {error && (
        <Box sx={{ mb: 2 }}>
          {error}
          <button type="button" onClick={handleRetry}>
            Повторить
          </button>
        </Box>
      )}

      <Paper variant="outlined">
        <TableContainer>
          <Table>
            <EmployeeTableHead sortBy={sortBy} order={order} onSortClick={handleSortClick} />

            <TableBody>
              {loading && employees.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7}>
                    <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
                      <CircularProgress />
                    </Box>
                  </TableCell>
                </TableRow>
              ) : employees.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7}>
                    <Box sx={{ textAlign: "center", p: 4 }}>Пользователи не найдены</Box>
                  </TableCell>
                </TableRow>
              ) : (
                <EmployeeTableRows
                  employees={employees}
                  currentUserId={user?.id}
                  isAdmin={isAdmin}
                  onOpenMenu={handleOpenMenu}
                  onViewEmployee={handleViewEmployee}
                />
              )}
            </TableBody>
          </Table>

          {loading && employees.length > 0 && (
            <Box sx={{ display: "flex", justifyContent: "center", p: 1 }}>
              <CircularProgress size={24} />
            </Box>
          )}
        </TableContainer>
      </Paper>
    </Box>
  );
}
