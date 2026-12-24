"use client";

import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useTranslations } from "next-intl";

import type { CreateEmployeeDialogProps } from "./CreateEmployeeDialog.type";

import styles from "./CreateEmployeeDialog.module.scss";

import { useEmployeeOptions } from "../../hooks/useEmployeeOptions";
import { useCreateEmployee } from "./useCreateEmployee";
export default function CreateEmployeeDialog(props: CreateEmployeeDialogProps) {
  const { open, onClose } = props;
  const t = useTranslations("Employees");
  const { departments, positions, loadingOptions, failed } = useEmployeeOptions();
  const {
    formData,
    saving,
    error: submitError,
    handleChange,
    handleSubmit,
  } = useCreateEmployee(props);
  const error = submitError ?? (failed ? t("createOptionsError") : null);
  const handleClose = () => {
    if (saving) return;
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="md"
      slotProps={{
        paper: {
          className: styles.dialogPaper,
        },
      }}
    >
      <Box component="form" onSubmit={handleSubmit}>
        <DialogTitle className={styles.dialogTitle}>
          <span>{t("createTitle")}</span>

          <IconButton
            onClick={handleClose}
            disabled={saving}
            aria-label="Close"
            className={styles.closeButton}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent className={styles.dialogContent}>
          <Box className={styles.formGrid}>
            <TextField
              placeholder={t("email")}
              type="email"
              value={formData.email}
              onChange={(event) => handleChange("email", event.target.value)}
              fullWidth
              required
            />

            <TextField
              placeholder={t("password")}
              type="password"
              value={formData.password}
              onChange={(event) => handleChange("password", event.target.value)}
              fullWidth
              required
            />

            <TextField
              placeholder={t("firstName")}
              value={formData.first_name}
              onChange={(event) => handleChange("first_name", event.target.value)}
              fullWidth
              required
            />

            <TextField
              placeholder={t("lastName")}
              value={formData.last_name}
              onChange={(event) => handleChange("last_name", event.target.value)}
              fullWidth
              required
            />

            <FormControl fullWidth disabled={loadingOptions}>
              <InputLabel>{t("department")}</InputLabel>
              <Select
                value={formData.department_id}
                label={t("department")}
                onChange={(event) => handleChange("department_id", event.target.value)}
              >
                <MenuItem value="">
                  <em>{t("noDepartment")}</em>
                </MenuItem>

                {departments.map((department) => (
                  <MenuItem key={department.id} value={department.id}>
                    {department.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth disabled={loadingOptions}>
              <InputLabel>{t("position")}</InputLabel>
              <Select
                value={formData.position_id}
                label={t("position")}
                onChange={(event) => handleChange("position_id", event.target.value)}
              >
                <MenuItem value="">
                  <em>{t("noPosition")}</em>
                </MenuItem>

                {positions.map((position) => (
                  <MenuItem key={position.id} value={position.id}>
                    {position.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>{t("role")}</InputLabel>
              <Select
                value={formData.role}
                label={t("role")}
                onChange={(event) => handleChange("role", event.target.value)}
              >
                <MenuItem value="Employee">Employee</MenuItem>
                <MenuItem value="Admin">Admin</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {loadingOptions && (
            <Box className={styles.loading}>
              <CircularProgress size={24} />
            </Box>
          )}

          {error && <Box className={styles.error}>{error}</Box>}
        </DialogContent>

        <DialogActions className={styles.dialogActions}>
          <Button onClick={handleClose} disabled={saving} className={styles.cancelButton}>
            {t("cancel")}
          </Button>

          <Button
            type="submit"
            variant="contained"
            disabled={saving || loadingOptions}
            className={styles.createButton}
          >
            {saving ? <CircularProgress size={20} /> : t("create")}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
