"use client";

import {
  Alert,
  Box,
  Button,
  ButtonBase,
  Checkbox,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import { useTranslations } from "next-intl";

import { useSkillCatalog } from "../model/useSkillCatalog";

import styles from "./skillCatalogSection.module.css";

export function SkillCatalogSection() {
  const t = useTranslations("Skills");

  const {
    categories,
    skills,
    selectedCategory,
    selectedCategoryId,
    categorySkills,
    selectedCategoryIds,
    selectedSkillIds,
    categoriesToDelete,
    skillsToDelete,
    categoryName,
    skillName,
    isCategoryDialogOpen,
    isSkillDialogOpen,
    isDeleteDialogOpen,
    isLoading,
    isSaving,
    isDeleting,
    error,
    hasSelectedItems,
    canAddCategory,
    canAddSkill,
    setCategoryName,
    setSkillName,
    handleSelectCategory,
    handleToggleCategory,
    handleToggleSkill,
    handleOpenCategoryDialog,
    handleCloseCategoryDialog,
    handleOpenSkillDialog,
    handleCloseSkillDialog,
    handleCreateCategory,
    handleCreateSkill,
    handleOpenDeleteDialog,
    handleCloseDeleteDialog,
    handleDeleteSelected,
  } = useSkillCatalog();

  const selectedCategorySkillIds = new Set(
    skills
      .filter((skill) => selectedCategoryIds.includes(skill.categoryId))
      .map((skill) => skill.id),
  );

  const visibleSkillsToDelete = skillsToDelete.filter(
    (skill) => !selectedCategorySkillIds.has(skill.id),
  );

  return (
    <Box className={styles.catalogPage}>
      <Box className={styles.content}>
        <Typography className={styles.title}>{t("catalogTitle")}</Typography>

        {error && (
          <Alert severity="error" className={styles.error}>
            {t(error as "loadError" | "saveError" | "deleteError")}
          </Alert>
        )}

        {isLoading ? (
          <Box className={styles.loader}>
            <CircularProgress />
          </Box>
        ) : (
          <Box className={styles.catalog}>
            <Box className={styles.categoriesPanel}>
              <Typography className={styles.sectionTitle}>{t("category")}</Typography>

              <Box className={styles.categoryList}>
                {categories.length === 0 ? (
                  <Typography className={styles.empty}>{t("emptyCategories")}</Typography>
                ) : (
                  categories.map((category) => {
                    const isSelected = selectedCategoryId === category.id;
                    const isMarked = selectedCategoryIds.includes(category.id);

                    return (
                      <Box
                        key={category.id}
                        className={`${styles.categoryRow} ${
                          isSelected ? styles.activeCategory : ""
                        }`}
                      >
                        <Checkbox
                          checked={isMarked}
                          onChange={() => handleToggleCategory(category.id)}
                          disabled={isDeleting}
                          size="small"
                          className={styles.checkbox}
                        />

                        <ButtonBase
                          className={styles.categoryButton}
                          onClick={() => handleSelectCategory(category.id)}
                          disabled={isDeleting}
                          disableRipple
                        >
                          <Typography className={styles.categoryName}>{category.name}</Typography>

                          <Typography className={styles.categoryCount}>
                            {category._count.skills}
                          </Typography>
                        </ButtonBase>
                      </Box>
                    );
                  })
                )}
              </Box>

              <Button
                variant="outlined"
                startIcon={<AddIcon />}
                onClick={handleOpenCategoryDialog}
                disabled={isDeleting || isSaving}
                className={styles.addButton}
              >
                {t("addCategory")}
              </Button>
            </Box>

            <Box className={styles.skillsPanel}>
              <Typography className={styles.sectionTitle}>
                {selectedCategory?.name ?? t("skill")}
              </Typography>

              <Box className={styles.skillList}>
                {!selectedCategory ? (
                  <Typography className={styles.empty}>{t("emptyCategories")}</Typography>
                ) : categorySkills.length === 0 ? (
                  <Typography className={styles.empty}>{t("emptySkills")}</Typography>
                ) : (
                  categorySkills.map((skill) => {
                    const isMarked = selectedSkillIds.includes(skill.id);

                    return (
                      <Box
                        key={skill.id}
                        className={`${styles.skillRow} ${isMarked ? styles.selectedSkill : ""}`}
                      >
                        <Checkbox
                          checked={isMarked}
                          onChange={() => handleToggleSkill(skill.id)}
                          disabled={isDeleting}
                          size="small"
                          className={styles.checkbox}
                        />

                        <Typography className={styles.skillName}>{skill.name}</Typography>
                      </Box>
                    );
                  })
                )}
              </Box>

              <Button
                variant="outlined"
                startIcon={<AddIcon />}
                onClick={handleOpenSkillDialog}
                disabled={!selectedCategory || isDeleting || isSaving}
                className={styles.addButton}
              >
                {t("addSkill")}
              </Button>
            </Box>
          </Box>
        )}

        <Box className={styles.actions}>
          {hasSelectedItems && (
            <Button
              variant="contained"
              startIcon={
                isDeleting ? <CircularProgress size={18} color="inherit" /> : <DeleteIcon />
              }
              onClick={handleOpenDeleteDialog}
              disabled={isDeleting || isLoading}
              className={styles.deleteButton}
            >
              {t("removeSelected")}
              <span className={styles.deleteCount}>
                {selectedCategoryIds.length + selectedSkillIds.length}
              </span>
            </Button>
          )}
        </Box>
      </Box>

      <Dialog
        open={isCategoryDialogOpen}
        onClose={handleCloseCategoryDialog}
        fullWidth
        maxWidth="xs"
        classes={{ paper: styles.dialog }}
      >
        <DialogTitle className={styles.dialogTitle}>{t("addCategory")}</DialogTitle>

        <DialogContent>
          <TextField
            fullWidth
            autoFocus
            label={t("categoryName")}
            value={categoryName}
            onChange={(event) => setCategoryName(event.target.value)}
            className={styles.dialogField}
          />
        </DialogContent>

        <DialogActions className={styles.modalActions}>
          <Button
            variant="outlined"
            onClick={handleCloseCategoryDialog}
            disabled={isSaving}
            className={styles.cancelButton}
          >
            {t("cancel")}
          </Button>

          <Button
            variant="contained"
            onClick={handleCreateCategory}
            disabled={!canAddCategory || isSaving}
            className={styles.confirmButton}
          >
            {isSaving ? <CircularProgress size={20} color="inherit" /> : t("confirm")}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={isSkillDialogOpen}
        onClose={handleCloseSkillDialog}
        fullWidth
        maxWidth="xs"
        classes={{ paper: styles.dialog }}
      >
        <DialogTitle className={styles.dialogTitle}>{t("addSkill")}</DialogTitle>

        <DialogContent>
          <TextField
            fullWidth
            autoFocus
            label={t("skillName")}
            value={skillName}
            onChange={(event) => setSkillName(event.target.value)}
            className={styles.dialogField}
          />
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
            disabled={!canAddSkill || isSaving}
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
        maxWidth="sm"
        classes={{ paper: styles.dialog }}
      >
        <DialogTitle className={styles.dialogTitle}>
          {categoriesToDelete.length > 0 ? t("deleteCategoryTitle") : t("deleteSkillTitle")}
        </DialogTitle>

        <DialogContent>
          {categoriesToDelete.map((category) => {
            const categorySkillsToDelete = skills.filter(
              (skill) => skill.categoryId === category.id,
            );

            return (
              <Box key={category.id} className={styles.deleteGroup}>
                <Typography className={styles.deleteMessage}>
                  {t("deleteCategoryMessage", { name: category.name })}
                </Typography>

                <Typography className={styles.warning}>{t("deleteCategoryWarning")}</Typography>

                {categorySkillsToDelete.length > 0 ? (
                  <Box className={styles.deleteList}>
                    {categorySkillsToDelete.map((skill) => (
                      <Typography key={skill.id} className={styles.deleteItem}>
                        • {skill.name}
                      </Typography>
                    ))}
                  </Box>
                ) : (
                  <Typography className={styles.empty}>{t("deleteCategoryEmpty")}</Typography>
                )}
              </Box>
            );
          })}

          {visibleSkillsToDelete.length > 0 && (
            <Box className={styles.deleteGroup}>
              <Typography className={styles.deleteMessage}>
                {visibleSkillsToDelete.length === 1
                  ? t("deleteSkillMessage", {
                      name: visibleSkillsToDelete[0].name,
                    })
                  : t("deleteSkill")}
              </Typography>

              {visibleSkillsToDelete.length > 1 && (
                <Box className={styles.deleteList}>
                  {visibleSkillsToDelete.map((skill) => (
                    <Typography key={skill.id} className={styles.deleteItem}>
                      • {skill.name}
                    </Typography>
                  ))}
                </Box>
              )}
            </Box>
          )}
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
            onClick={handleDeleteSelected}
            disabled={isDeleting}
            className={styles.confirmButton}
          >
            {isDeleting ? <CircularProgress size={20} color="inherit" /> : t("deleteCategory")}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
