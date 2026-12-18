"use client";

import { useMemo, useState } from "react";
import type { MouseEvent } from "react";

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
  FormControl,
  IconButton,
  InputLabel,
  Menu,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import DeleteIcon from "@mui/icons-material/Delete";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";

import { useLocale, useTranslations } from "next-intl";

import { useSkillCatalog } from "../model/useSkillCatalog";

import styles from "./skillCatalogSection.module.css";

type SortField = "name" | "type" | "category";
type SortOrder = "asc" | "desc";

export function SkillCatalogSection() {
  const t = useTranslations("Skills");
  const locale = useLocale();

  const {
    types,
    availableCategories,
    skillsWithCategories,
    skillName,
    selectedTypeId,
    selectedCategoryId,
    newTypeName,
    newCategoryName,
    isCreatingType,
    isCreatingCategory,
    skillToDelete,
    isSkillDialogOpen,
    isDeleteDialogOpen,
    isLoading,
    isSaving,
    isDeleting,
    error,
    canCreateSkill,
    setSkillName,
    setNewTypeName,
    setNewCategoryName,
    handleSelectType,
    handleSelectCategory,
    handleOpenSkillDialog,
    handleCloseSkillDialog,
    handleCreateSkill,
    handleOpenDeleteDialog,
    handleCloseDeleteDialog,
    handleDeleteSkill,
  } = useSkillCatalog();

  const [search, setSearch] = useState("");
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
  const [menuSkillId, setMenuSkillId] = useState("");
  const [sortField, setSortField] = useState<SortField>("type");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder((previous) => (previous === "asc" ? "desc" : "asc"));
      return;
    }

    setSortField(field);
    setSortOrder("asc");
  };

  const filteredSkills = useMemo(() => {
    const value = search.trim().toLowerCase();

    return skillsWithCategories
      .filter((skill) =>
        [skill.name, skill.typeName, skill.categoryName].some((item) =>
          item.toLowerCase().includes(value),
        ),
      )
      .sort((a, b) => {
        const field =
          sortField === "name" ? "name" : sortField === "type" ? "typeName" : "categoryName";

        const result = a[field].localeCompare(b[field], locale, {
          sensitivity: "base",
          numeric: true,
        });

        return sortOrder === "asc" ? result : -result;
      });
  }, [skillsWithCategories, search, sortField, sortOrder, locale]);

  const handleOpenMenu = (event: MouseEvent<HTMLElement>, skillId: string) => {
    setMenuAnchor(event.currentTarget);
    setMenuSkillId(skillId);
  };

  const handleCloseMenu = () => {
    setMenuAnchor(null);
    setMenuSkillId("");
  };

  const handleDeleteFromMenu = () => {
    const skill = skillsWithCategories.find((item) => item.id === menuSkillId);

    handleCloseMenu();

    if (skill) {
      handleOpenDeleteDialog(skill);
    }
  };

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
            {t(error as "loadError" | "saveError" | "deleteError")}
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
            variant="text"
            startIcon={<AddIcon />}
            onClick={handleOpenSkillDialog}
            className={styles.createButton}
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
                        onClick={(event) => handleOpenMenu(event, skill.id)}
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

      <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={handleCloseMenu}>
        <MenuItem onClick={handleDeleteFromMenu}>
          <DeleteIcon fontSize="small" className={styles.menuIcon} />
          {t("deleteSkill")}
        </MenuItem>
      </Menu>

      <Dialog
        open={isSkillDialogOpen}
        onClose={handleCloseSkillDialog}
        fullWidth
        maxWidth="xs"
        classes={{ paper: styles.dialog }}
      >
        <DialogTitle className={styles.dialogTitle}>{t("createSkillTitle")}</DialogTitle>

        <DialogContent className={styles.dialogContent}>
          <TextField
            fullWidth
            autoFocus
            label={t("skillName")}
            value={skillName}
            onChange={(event) => setSkillName(event.target.value)}
            className={styles.dialogField}
          />

          <FormControl fullWidth className={styles.dialogField}>
            <InputLabel id="skill-type-label">{t("type")}</InputLabel>

            <Select
              labelId="skill-type-label"
              value={isCreatingType ? "__create_new__" : selectedTypeId}
              label={t("type")}
              onChange={(event) => handleSelectType(event.target.value)}
            >
              {types.map((type) => (
                <MenuItem key={type.id} value={type.id}>
                  {type.name}
                </MenuItem>
              ))}

              <MenuItem value="__create_new__">{t("createNewType")}</MenuItem>
            </Select>
          </FormControl>

          {isCreatingType && (
            <TextField
              fullWidth
              label={t("newTypeName")}
              value={newTypeName}
              onChange={(event) => setNewTypeName(event.target.value)}
              className={styles.dialogField}
            />
          )}

          <FormControl
            fullWidth
            className={styles.dialogField}
            disabled={!selectedTypeId && !isCreatingType}
          >
            <InputLabel id="skill-category-label">{t("categoryColumn")}</InputLabel>

            <Select
              labelId="skill-category-label"
              value={isCreatingCategory ? "__create_new__" : selectedCategoryId}
              label={t("categoryColumn")}
              onChange={(event) => handleSelectCategory(event.target.value)}
            >
              {availableCategories.map((category) => (
                <MenuItem key={category.id} value={category.id}>
                  {category.name}
                </MenuItem>
              ))}

              <MenuItem value="__create_new__">{t("createNewCategory")}</MenuItem>
            </Select>
          </FormControl>

          {isCreatingCategory && (
            <TextField
              fullWidth
              label={t("newCategoryName")}
              value={newCategoryName}
              onChange={(event) => setNewCategoryName(event.target.value)}
              className={styles.dialogField}
            />
          )}
        </DialogContent>

        <DialogActions className={styles.modalActions}>
          <Button
            variant="outlined"
            onClick={handleCloseSkillDialog}
            disabled={isSaving}
            className={styles.cancelButton}
          >
            {t("cancel")}
          </Button>

          <Button
            variant="contained"
            onClick={handleCreateSkill}
            disabled={!canCreateSkill || isSaving}
            className={styles.confirmButton}
          >
            {isSaving ? <CircularProgress size={20} color="inherit" /> : t("confirm")}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={isDeleteDialogOpen}
        onClose={handleCloseDeleteDialog}
        fullWidth
        maxWidth="xs"
        classes={{ paper: styles.dialog }}
      >
        <DialogTitle className={styles.dialogTitle}>{t("deleteSkillTitle")}</DialogTitle>

        <DialogContent className={styles.dialogContent}>
          <Typography>{t("deleteSkillMessage", { name: skillToDelete?.name ?? "" })}</Typography>
        </DialogContent>

        <DialogActions className={styles.modalActions}>
          <Button
            variant="outlined"
            onClick={handleCloseDeleteDialog}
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
