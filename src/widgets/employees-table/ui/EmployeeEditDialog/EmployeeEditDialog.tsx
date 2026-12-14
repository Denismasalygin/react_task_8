"use client";

import { useEffect, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { useTranslations } from "next-intl";

import type { EmployeeEditDialogProps, EmployeeEditFormData } from "./EmployeeEditDialog.types";

import { updateUser } from "@/features/employees/api/updateUser";
import { getDepartments } from "@/features/employees/api/getDepartments";
import { getPositions } from "@/features/employees/api/getPositions";

import type { Department } from "@/features/employees/api/getDepartments";
import type { Position } from "@/features/employees/api/getPositions";

import styles from "./EmployeeEditDialog.module.scss";

const INITIAL_FORM_DATA: EmployeeEditFormData = {
  email: "",
  first_name: "",
  last_name: "",
  role: "Employee",
  department_id: "",
  position_id: "",
};

export default function EmployeeEditDialog({
  open,
  employee,
  onClose,
  onSaved,
}: EmployeeEditDialogProps) {
  const t = useTranslations("Employees");

  const [formData, setFormData] = useState<EmployeeEditFormData>(() => {
    if (!employee) return INITIAL_FORM_DATA;

    return {
      email: employee.email,
      first_name: employee.profile?.first_name ?? "",
      last_name: employee.profile?.last_name ?? "",
      role: employee.role === "Admin" ? "Admin" : "Employee",
      department_id: employee.department?.id ?? "",
      position_id: employee.position?.id ?? "",
    };
  });

  const [departments, setDepartments] = useState<Department[]>([]);
  const [positions, setPositions] = useState<Position[]>([]);
  const [loadingOptions, setLoadingOptions] = useState(Boolean(employee));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!employee) return;

    let cancelled = false;

    const loadOptions = async () => {
      try {
        const [departmentsData, positionsData] = await Promise.all([
          getDepartments(),
          getPositions(),
        ]);

        if (!cancelled) {
          setDepartments(departmentsData);
          setPositions(positionsData);
        }
      } catch {
        if (!cancelled) {
          setError(t("editOptionsError"));
        }
      } finally {
        if (!cancelled) {
          setLoadingOptions(false);
        }
      }
    };

    void loadOptions();

    return () => {
      cancelled = true;
    };
  }, [employee, t]);

  const handleChange = (field: keyof EmployeeEditFormData, value: string) => {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!employee) return;

    if (!formData.email.trim() || !formData.first_name.trim() || !formData.last_name.trim()) {
      setError(t("editRequiredFields"));
      return;
    }

    setSaving(true);
    setError(null);

    try {
      await updateUser(employee.id, {
        email: formData.email.trim(),
        first_name: formData.first_name.trim(),
        last_name: formData.last_name.trim(),
        role: formData.role,
        department_id: formData.department_id || null,
        position_id: formData.position_id || null,
      });

      onSaved();
    } catch {
      setError(t("editError"));
    } finally {
      setSaving(false);
    }
  };

  const handleClose = () => {
    if (saving) return;

    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      slotProps={{
        paper: {
          className: styles.dialogPaper,
        },
      }}
    >
      <Box component="form" onSubmit={handleSubmit}>
        <DialogTitle className={styles.dialogTitle}>{t("editTitle")}</DialogTitle>

        <DialogContent className={styles.dialogContent}>
          <TextField
            label={t("email")}
            type="email"
            value={formData.email}
            onChange={(event) => handleChange("email", event.target.value)}
            fullWidth
            required
          />

          <Box className={styles.nameFields}>
            <TextField
              label={t("firstName")}
              value={formData.first_name}
              onChange={(event) => handleChange("first_name", event.target.value)}
              fullWidth
              required
            />

            <TextField
              label={t("lastName")}
              value={formData.last_name}
              onChange={(event) => handleChange("last_name", event.target.value)}
              fullWidth
              required
            />
          </Box>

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
            className={styles.saveButton}
          >
            {saving ? <CircularProgress size={20} /> : t("save")}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
