"use client";

import { useState } from "react";

import {
  Alert,
  Box,
  Button,
  ButtonBase,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Menu,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import DeleteIcon from "@mui/icons-material/Delete";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";

import { useTranslations } from "next-intl";

import { useSkillCatalog, useSkillDeletion } from "../model/useSkillCatalog";

import styles from "./skillCatalogSection.module.css";

import { useSkillFilters } from "../model/useSkillFilters";

import type { SortField, SkillMenu } from "../model/skillCatalog.type";
import { SkillCreateDialog } from "./SkillCreateDialog";
export function SkillCatalogSection() {
  const t = useTranslations("Skills");
  const { categories, skillsWithCategories, isLoading, error, reload, remove } = useSkillCatalog();
  const { search, setSearch, filteredSkills, sortOrder, sortField, handleSort } =
    useSkillFilters(skillsWithCategories);
  const { skillToDelete, isDeleting, failed, select, handleDeleteSkill } = useSkillDeletion(remove);
  const [creating, setCreating] = useState(false);
  const [menu, setMenu] = useState<SkillMenu | null>(null);
  function handleDeleteFromMenu() {
    if (menu) select(menu.skill);
    setMenu(null);
  }
  const renderSortHeader = (field: SortField, label: string) => (
    <ButtonBase className={styles.sortHeader} onClick={() => handleSort(field)} disableRipple>
      <Typography>{label}</Typography>

      {sortField === field && (
        <ArrowUpwardIcon
          className={`${styles.sortIcon} ${sortOrder === "desc" ? styles.sortIconDescending : ""}`}
        />
      )}
    </ButtonBase>
  );

  return (
    <Box className={styles.catalogPage}>
      <Box className={styles.content}>
        <Typography className="pageTitle">{t("catalogTitle")}</Typography>

        {error && (
          <Alert severity="error" className={styles.error}>
            {t("loadError")}
          </Alert>
        )}

        <Box className={styles.toolbar}>
          <TextField
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t("searchPlaceholder")}
            size="small"
            className={styles.search}
          />

          <Button
            disableRipple
            variant="text"
            startIcon={<AddIcon />}
            onClick={() => setCreating(true)}
            className={`catalogAction ${styles.createButton}`}
            disabled={isLoading}
          >
            {t("addSkill").toUpperCase()}
          </Button>
        </Box>

        {isLoading ? (
          <Box className={styles.loader}>
            <CircularProgress />
          </Box>
        ) : (
          <Box className={styles.tableWrapper}>
            <Box className={styles.table}>
              <Box className={`${styles.tableRow} ${styles.tableHeader}`}>
                {renderSortHeader("name", t("skillName"))}
                {renderSortHeader("type", t("type"))}
                {renderSortHeader("category", t("categoryColumn"))}
                <Box />
              </Box>

              {filteredSkills.length === 0 ? (
                <Typography className={styles.empty}>
                  {search ? t("noResults") : t("emptySkills")}
                </Typography>
              ) : (
                filteredSkills.map((skill) => (
                  <Box key={skill.id} className={styles.tableRow}>
                    <Typography className={styles.cellName}>{skill.name}</Typography>

                    <Typography className={styles.cell}>{skill.typeName || "—"}</Typography>

                    <Typography className={styles.cell}>{skill.categoryName || "—"}</Typography>

                    <Box className={styles.rowActions}>
                      <IconButton
                        onClick={(event) => setMenu({ anchor: event.currentTarget, skill })}
                        size="small"
                        aria-label={t("deleteSkill")}
                      >
                        <MoreVertIcon />
                      </IconButton>
                    </Box>
                  </Box>
                ))
              )}
            </Box>
          </Box>
        )}
      </Box>

      <Menu anchorEl={menu?.anchor} open={Boolean(menu)} onClose={() => setMenu(null)}>
        <MenuItem onClick={handleDeleteFromMenu}>
          <DeleteIcon fontSize="small" className={styles.menuIcon} />
          {t("deleteSkill")}
        </MenuItem>
      </Menu>

      {creating && (
        <SkillCreateDialog
          categories={categories}
          skills={skillsWithCategories}
          onClose={() => setCreating(false)}
          onCreated={() => {
            setCreating(false);
            reload();
          }}
        />
      )}
      <Dialog
        open={!!skillToDelete}
        onClose={() => select(null)}
        fullWidth
        maxWidth="xs"
        classes={{ paper: styles.dialog }}
      >
        <DialogTitle className={styles.dialogTitle}>{t("deleteSkillTitle")}</DialogTitle>

        <DialogContent className={styles.dialogContent}>
          {failed && <Alert severity="error">{t("deleteError")}</Alert>}
          <Typography>{t("deleteSkillMessage", { name: skillToDelete?.name ?? "" })}</Typography>
        </DialogContent>

        <DialogActions className={styles.modalActions}>
          <Button
            variant="outlined"
            onClick={() => select(null)}
            disabled={isDeleting}
            className={styles.cancelButton}
          >
            {t("cancel")}
          </Button>

          <Button
            variant="contained"
            onClick={handleDeleteSkill}
            disabled={isDeleting}
            className={styles.confirmButton}
          >
            {isDeleting ? <CircularProgress size={20} color="inherit" /> : t("deleteSkill")}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
