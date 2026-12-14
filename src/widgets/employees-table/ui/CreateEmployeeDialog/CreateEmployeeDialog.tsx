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
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useTranslations } from "next-intl";

import { createUser } from "@/features/employees/api/createUser";
import { getDepartments } from "@/features/employees/api/getDepartments";
import { getPositions } from "@/features/employees/api/getPositions";

import type { Department } from "@/features/employees/api/getDepartments";
import type { Position } from "@/features/employees/api/getPositions";
import type {
  CreateEmployeeDialogProps,
  CreateEmployeeFormData,
} from "./CreateEmployeeDialog.types";

import styles from "./CreateEmployeeDialog.module.scss";

const INITIAL_FORM_DATA: CreateEmployeeFormData = {
  email: "",
  password: "",
  first_name: "",
  last_name: "",
  department_id: "",
  position_id: "",
  role: "Employee",
};

export default function CreateEmployeeDialog({
  open,
  onClose,
  onCreated,
}: CreateEmployeeDialogProps) {
  const t = useTranslations("Employees");

  const [formData, setFormData] = useState<CreateEmployeeFormData>(INITIAL_FORM_DATA);

  const [departments, setDepartments] = useState<Department[]>([]);
  const [positions, setPositions] = useState<Position[]>([]);
  const [loadingOptions, setLoadingOptions] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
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
          setError(t("createOptionsError"));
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
  }, [t]);

  const handleChange = (field: keyof CreateEmployeeFormData, value: string) => {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      !formData.email.trim() ||
      !formData.password ||
      !formData.first_name.trim() ||
      !formData.last_name.trim()
    ) {
      setError(t("createRequiredFields"));
      return;
    }

    setSaving(true);
    setError(null);

    try {
      await createUser({
        email: formData.email.trim(),
        password: formData.password,
        first_name: formData.first_name.trim(),
        last_name: formData.last_name.trim(),
        role: formData.role,
        department_id: formData.department_id || null,
        position_id: formData.position_id || null,
      });

      onCreated();
    } catch {
      setError(t("createError"));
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
