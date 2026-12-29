"use client";

import { useTranslations } from "next-intl";
import { Box, Menu, MenuItem } from "@mui/material";
import { DeleteOutlined, EditOutlined } from "@mui/icons-material";
import type { EmployeeActionsMenuProps } from "../../model/EmployeeActionsMenuProps.types";
import styles from "./EmployeeActionsMenu.module.scss";

export default function EmployeeActionsMenu({
  anchorEl,
  isAdmin,
  canDelete,
  onClose,
  onView,
  onEdit,
  onDelete,
}: EmployeeActionsMenuProps) {
  const t = useTranslations("Employees");

  return (
    <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={onClose}>
      <MenuItem onClick={onView}>{t("viewDetails")}</MenuItem>

      {isAdmin && (
        <MenuItem onClick={onEdit}>
          <EditOutlined fontSize="small" />

          <Box component="span" className={styles.menuItemText}>
            {t("edit")}
          </Box>
        </MenuItem>
      )}

      {canDelete && (
        <MenuItem onClick={onDelete}>
          <DeleteOutlined fontSize="small" />

          <Box component="span" className={styles.menuItemText}>
            {t("delete")}
          </Box>
        </MenuItem>
      )}
    </Menu>
  );
}
