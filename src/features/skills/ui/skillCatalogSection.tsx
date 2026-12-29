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
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useTranslations } from "next-intl";

import { useSkillCatalog, useSkillDeletion } from "../model/useSkillCatalog";
import { useSkillFilters } from "../model/useSkillFilters";
import type { SkillMenu, SortField } from "../model/skillCatalog.type";
import { SkillCreateDialog } from "./SkillCreateDialog";

import styles from "./skillCatalogSection.module.css";

export function SkillCatalogSection() {
  const t = useTranslations("Skills");
  const actionsText = useTranslations("Positions");
  const { categories, skillsWithCategories, isLoading, error, reload, remove } = useSkillCatalog();
  const { search, setSearch, filteredSkills, sortOrder, sortField, handleSort } =
    useSkillFilters(skillsWithCategories);
  const { skillToDelete, isDeleting, failed, select, handleDeleteSkill } = useSkillDeletion(remove);

  const [form, setForm] = useState<{ skill?: SkillMenu["skill"] } | null>(null);
  const [menu, setMenu] = useState<SkillMenu | null>(null);

  function handleEditFromMenu() {
    if (menu) setForm({ skill: menu.skill });
    setMenu(null);
  }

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
            onClick={() => setForm({})}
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
                        aria-label={`${actionsText("actions")}: ${skill.name}`}
                        aria-haspopup="menu"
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
        <MenuItem onClick={handleEditFromMenu}>
          <EditIcon fontSize="small" className={styles.menuIcon} />
          {actionsText("edit")}
        </MenuItem>
        <MenuItem onClick={handleDeleteFromMenu}>
          <DeleteIcon fontSize="small" className={styles.menuIcon} />
          {t("deleteSkill")}
        </MenuItem>
      </Menu>

      {form && (
        <SkillCreateDialog
          key={form.skill?.id ?? "create"}
          categories={categories}
          skills={skillsWithCategories}
          skill={form.skill}
          onClose={() => setForm(null)}
          onCreated={() => {
            setForm(null);
            reload();
          }}
        />
      )}

      <Dialog
        open={Boolean(skillToDelete)}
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
