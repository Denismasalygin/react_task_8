"use client";

import { useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Menu,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableContainer,
  TableCell,
  TableRow,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

import { useTranslations } from "next-intl";

import { useAuthStore } from "@/features/auth/model/auth.store";

import type { User } from "@/entities/user/model/user.type";
import { useRouter } from "@/i18n/navigation";

import { EmployeeDeleteDialog } from "./EmployeeDeleteDialog";
import { useEmployeeDeletion } from "../../hooks/useEmployeeDeletion";
import { useEmployeeSearch } from "../../hooks/useEmployeeSearch";
import { useEmployeesData } from "../../hooks/useEmployeesData";
import { useEmployeesTable } from "../../hooks/useEmployeesTable";
import EmployeeSearch from "../EmployeeSearch/EmployeeSearch";
import EmployeeTableHead from "../EmployeeTableHead/EmployeeTableHead";
import EmployeeTableRows from "../EmployeeTableRow/EmployeeTableRows";
import EmployeeEditDialog from "../EmployeeEditDialog/EmployeeEditDialog";
import CreateEmployeeDialog from "../CreateEmployeeDialog/CreateEmployeeDialog";

import styles from "../EmployeeTableRow/EmployeeTableRow.module.scss";
import buttonStyles from "./EmployeesTable.module.scss";

export default function EmployeesTable() {
  const t = useTranslations("Employees");

  const user = useAuthStore((state) => state.user);
  const isAdmin = user?.role === "Admin";
  const router = useRouter();

  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
  const [selectedEmployee, setSelectedEmployee] = useState<User | null>(null);

  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const { search, searchInput, handleSearchInputChange: handleSearchChange } = useEmployeeSearch();
  const { employees: rows, loading, error, handleRetry } = useEmployeesData({ search });
  const { employees, sortBy, order, handleSortClick } = useEmployeesTable(rows);
  const { isDeleteDialogOpen, isDeleting, deleteError, select, handleDeleteEmployee } =
    useEmployeeDeletion(handleRetry);
  const handleViewEmployee = (employee: User) => {
    router.push(`/users/${employee.id}/profile`);
  };

  const handleOpenMenu = (event: React.MouseEvent<HTMLElement>, employee: User) => {
    setMenuAnchor(event.currentTarget);
    setSelectedEmployee(employee);
  };

  const handleCloseMenu = () => {
    setMenuAnchor(null);
  };

  const handleOpenEditDialog = () => {
    handleCloseMenu();
    if (isAdmin) setIsEditDialogOpen(true);
    else if (selectedEmployee) handleViewEmployee(selectedEmployee);
  };

  const handleCloseEditDialog = () => {
    setIsEditDialogOpen(false);
    setSelectedEmployee(null);
  };

  const handleEmployeeSaved = () => {
    handleCloseEditDialog();
    handleRetry();
  };

  function handleOpenDeleteDialog() {
    handleCloseMenu();
    if (isAdmin && selectedEmployee) select(selectedEmployee.id);
  }
  const handleCloseDeleteDialog = () => select(null);
  return (
    <Box>
      <Box className={buttonStyles.tableToolbar}>
        <EmployeeSearch value={searchInput} onChange={handleSearchChange} />

        {isAdmin && (
          <Button
            disableRipple
            variant="text"
            onClick={() => setIsCreateDialogOpen(true)}
            startIcon={<AddIcon />}
            className="catalogAction"
          >
            {t("createUser")}
          </Button>
        )}
      </Box>

      {error && (
        <Box className={buttonStyles.loadError}>
          {t("loadError")}
          <button type="button" onClick={handleRetry}>
            {t("retry")}
          </button>
        </Box>
      )}

      <Paper variant="outlined" className={styles.paper}>
        <TableContainer>
          <Table className={styles.table}>
            <EmployeeTableHead sortBy={sortBy} order={order} onSortClick={handleSortClick} />

            <TableBody>
              {loading && employees.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7}>
                    <Box className="loadingIndicator">
                      <CircularProgress />
                    </Box>
                  </TableCell>
                </TableRow>
              ) : employees.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7}>
                    <Box className={buttonStyles.emptyState}>{t("empty")}</Box>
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
            <Box className="loadingIndicator compact">
              <CircularProgress size={24} />
            </Box>
          )}
        </TableContainer>
      </Paper>

      <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={handleCloseMenu}>
        <MenuItem onClick={handleOpenEditDialog}>{t("edit")}</MenuItem>
        {isAdmin && <MenuItem onClick={handleOpenDeleteDialog}>{t("delete")}</MenuItem>}
      </Menu>

      {isAdmin && isDeleteDialogOpen && selectedEmployee && (
        <EmployeeDeleteDialog
          email={selectedEmployee.email}
          busy={isDeleting}
          error={deleteError}
          onClose={handleCloseDeleteDialog}
          onConfirm={handleDeleteEmployee}
        />
      )}
      {isEditDialogOpen && selectedEmployee && (
        <EmployeeEditDialog
          key={selectedEmployee.id}
          open={isEditDialogOpen}
          employee={selectedEmployee}
          onClose={handleCloseEditDialog}
          onSaved={handleEmployeeSaved}
        />
      )}

      {isAdmin && isCreateDialogOpen && (
        <CreateEmployeeDialog
          open={isCreateDialogOpen}
          onClose={() => setIsCreateDialogOpen(false)}
          onCreated={() => {
            setIsCreateDialogOpen(false);
            handleRetry();
          }}
        />
      )}
    </Box>
  );
}
