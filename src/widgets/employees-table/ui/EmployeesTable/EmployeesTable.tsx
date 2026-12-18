"use client";

import { useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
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
import CloseIcon from "@mui/icons-material/Close";
import { useTranslations } from "next-intl";

import { useAuthStore } from "@/features/auth/model/auth.store";
import { deleteUser } from "@/features/employees/api/deleteUser";
import { EmployeeSortField } from "@/features/employees/model/employee-sort-field.types";
import type { User } from "@/entities/user/model/user.types";
import { useRouter } from "@/i18n/navigation";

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

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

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

  const handleOpenMenu = (event: React.MouseEvent<HTMLElement>, employee: User) => {
    setMenuAnchor(event.currentTarget);
    setSelectedEmployee(employee);
  };

  const handleCloseMenu = () => {
    setMenuAnchor(null);
  };

  const handleOpenEditDialog = () => {
    handleCloseMenu();
    setIsEditDialogOpen(true);
  };

  const handleCloseEditDialog = () => {
    setIsEditDialogOpen(false);
    setSelectedEmployee(null);
  };

  const handleEmployeeSaved = () => {
    setIsEditDialogOpen(false);
    setSelectedEmployee(null);
    handleRetry();
  };

  const handleOpenCreateDialog = () => {
    setIsCreateDialogOpen(true);
  };

  const handleCloseCreateDialog = () => {
    setIsCreateDialogOpen(false);
  };

  const handleEmployeeCreated = () => {
    setIsCreateDialogOpen(false);
    handleRetry();
  };

  const handleOpenDeleteDialog = () => {
    handleCloseMenu();
    setDeleteError(null);
    setIsDeleteDialogOpen(true);
  };

  const handleCloseDeleteDialog = () => {
    if (isDeleting) return;

    setIsDeleteDialogOpen(false);
    setSelectedEmployee(null);
    setDeleteError(null);
  };

  const handleDeleteEmployee = async () => {
    if (!selectedEmployee) return;

    setIsDeleting(true);
    setDeleteError(null);

    try {
      await deleteUser(selectedEmployee.id);

      setIsDeleteDialogOpen(false);
      setSelectedEmployee(null);
      handleRetry();
    } catch {
      setDeleteError(t("deleteError"));
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Box>
      <Box className={buttonStyles.tableToolbar}>
        <EmployeeSearch value={searchInput} onChange={handleSearchChange} />

        {isAdmin && (
          <Button
            variant="text"
            onClick={handleOpenCreateDialog}
            startIcon={<AddIcon />}
            className={buttonStyles.createUserButton}
          >
            {t("createUser")}
          </Button>
        )}
      </Box>

      {error && (
        <Box sx={{ mb: 2 }}>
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
                    <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
                      <CircularProgress />
                    </Box>
                  </TableCell>
                </TableRow>
              ) : employees.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7}>
                    <Box sx={{ textAlign: "center", p: 4 }}>{t("empty")}</Box>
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

      <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={handleCloseMenu}>
        <MenuItem onClick={handleOpenEditDialog}>{t("edit")}</MenuItem>
        <MenuItem onClick={handleOpenDeleteDialog}>{t("delete")}</MenuItem>
      </Menu>

      <Dialog
        open={isDeleteDialogOpen}
        onClose={handleCloseDeleteDialog}
        fullWidth
        maxWidth="sm"
        classes={{ paper: buttonStyles.deleteDialog }}
      >
        <DialogTitle className={buttonStyles.deleteDialogTitle}>
          {t("deleteTitle")}

          <IconButton
            onClick={handleCloseDeleteDialog}
            disabled={isDeleting}
            className={buttonStyles.closeDeleteDialog}
            aria-label={t("cancel")}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent className={buttonStyles.deleteDialogContent}>
          <DialogContentText className={buttonStyles.deleteDialogText}>
            {t("deleteConfirmation", {
              email: selectedEmployee?.email ?? "",
            })}
          </DialogContentText>

          {deleteError && <Box className={buttonStyles.deleteError}>{deleteError}</Box>}
        </DialogContent>

        <DialogActions className={buttonStyles.deleteDialogActions}>
          <Button
            onClick={handleCloseDeleteDialog}
            disabled={isDeleting}
            className={buttonStyles.cancelDeleteButton}
          >
            {t("cancel")}
          </Button>

          <Button
            onClick={handleDeleteEmployee}
            disabled={isDeleting}
            className={buttonStyles.confirmDeleteButton}
          >
            {isDeleting ? <CircularProgress size={20} /> : t("delete")}
          </Button>
        </DialogActions>
      </Dialog>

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
          onClose={handleCloseCreateDialog}
          onCreated={handleEmployeeCreated}
        />
      )}
    </Box>
  );
}
