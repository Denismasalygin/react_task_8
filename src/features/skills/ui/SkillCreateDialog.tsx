import { useRef } from "react";
import {
  Alert,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { useTranslations } from "next-intl";

import { activeCategories } from "../model/categories";
import { CREATE_NEW, useSkillCreation } from "../model/useSkillCreation";
import type { SkillDialogProps, SkillMenu } from "../model/skillCatalog.type";

import styles from "./skillCatalogSection.module.css";

type Props = SkillDialogProps & { skill?: SkillMenu["skill"] };

export function SkillCreateDialog({ categories, skills, skill, onClose, onCreated }: Props) {
  const nameInput = useRef<HTMLInputElement>(null);
  const t = useTranslations("Skills");
  const { draft, change, isSaving, failed, errors, handleCreateSkill } = useSkillCreation(
    onCreated,
    categories,
    skill,
  );

  const { skillName, newTypeName, newCategoryName, selectedTypeId, selectedCategoryId } = draft;
  const isCreatingType = selectedTypeId === CREATE_NEW;
  const isCreatingCategory = selectedCategoryId === CREATE_NEW;
  const available = skill ? categories : activeCategories(categories, skills);
  const types = available.filter((item) => !item.parent_id);
  const availableCategories = available.filter((item) => item.parent_id === selectedTypeId);

  const close = () => {
    if (!isSaving) onClose();
  };

  const handleSelectType = (id: string) =>
    change({
      selectedTypeId: id,
      selectedCategoryId: id === CREATE_NEW ? CREATE_NEW : "",
      newTypeName: "",
      newCategoryName: "",
    });

  const handleSelectCategory = (id: string) =>
    change({ selectedCategoryId: id, newCategoryName: "" });

  return (
    <Dialog open onClose={close} fullWidth maxWidth="xs" classes={{ paper: styles.dialog }}>
      <DialogTitle className={styles.dialogTitle}>
        {t(skill ? "update" : "createSkillTitle")}
      </DialogTitle>

      <form
        noValidate
        className={styles.createForm}
        onSubmit={(event) => {
          event.preventDefault();
          if (!skillName.trim()) nameInput.current?.focus();
          void handleCreateSkill();
        }}
      >
        <DialogContent className={styles.dialogContent}>
          {failed && <Alert severity="error">{t("saveError")}</Alert>}

          <TextField
            fullWidth
            autoFocus
            inputRef={nameInput}
            disabled={isSaving}
            label={t("skillName")}
            error={errors?.skillName}
            helperText={errors?.skillName && t("skillNameRequired")}
            value={skillName}
            onChange={(event) => change({ skillName: event.target.value })}
            className={styles.dialogField}
          />

          {isCreatingType ? (
            <TextField
              fullWidth
              disabled={isSaving}
              label={t("newTypeName")}
              error={errors?.type}
              helperText={errors?.type && t("newTypeNameRequired")}
              value={newTypeName}
              onChange={(event) => change({ newTypeName: event.target.value })}
              className={styles.dialogField}
            />
          ) : (
            <FormControl
              error={errors?.type}
              disabled={isSaving}
              fullWidth
              className={styles.dialogField}
            >
              <InputLabel id="skill-type-label">{t("type")}</InputLabel>

              <Select
                aria-describedby={errors?.type ? "skill-type-error" : undefined}
                labelId="skill-type-label"
                value={selectedTypeId}
                label={t("type")}
                onChange={(event) => handleSelectType(event.target.value)}
              >
                {types.map((type) => (
                  <MenuItem key={type.id} value={type.id}>
                    {type.name}
                  </MenuItem>
                ))}
                <MenuItem value={CREATE_NEW}>{t("createNewType")}</MenuItem>
              </Select>

              {errors?.type && (
                <FormHelperText id="skill-type-error">{t("typeRequired")}</FormHelperText>
              )}
            </FormControl>
          )}

          {isCreatingCategory ? (
            <TextField
              fullWidth
              disabled={isSaving}
              label={t("newCategoryName")}
              error={errors?.category}
              helperText={errors?.category && t("newCategoryNameRequired")}
              value={newCategoryName}
              onChange={(event) => change({ newCategoryName: event.target.value })}
              className={styles.dialogField}
            />
          ) : (
            <FormControl
              error={errors?.category}
              fullWidth
              className={styles.dialogField}
              disabled={isSaving || !selectedTypeId}
            >
              <InputLabel id="skill-category-label">{t("categoryColumn")}</InputLabel>

              <Select
                aria-describedby={errors?.category ? "skill-category-error" : undefined}
                labelId="skill-category-label"
                value={selectedCategoryId}
                label={t("categoryColumn")}
                onChange={(event) => handleSelectCategory(event.target.value)}
              >
                {skill && <MenuItem value="">—</MenuItem>}
                {availableCategories.map((category) => (
                  <MenuItem key={category.id} value={category.id}>
                    {category.name}
                  </MenuItem>
                ))}
                <MenuItem value={CREATE_NEW}>{t("createNewCategory")}</MenuItem>
              </Select>

              {errors?.category && (
                <FormHelperText id="skill-category-error">{t("categoryRequired")}</FormHelperText>
              )}
            </FormControl>
          )}
        </DialogContent>

        <DialogActions className={styles.modalActions}>
          <Button
            type="button"
            variant="outlined"
            onClick={close}
            disabled={isSaving}
            className={styles.cancelButton}
          >
            {t("cancel")}
          </Button>

          <Button
            variant="contained"
            type="submit"
            disabled={isSaving}
            className={styles.confirmButton}
          >
            {isSaving ? <CircularProgress size={20} color="inherit" /> : t("confirm")}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
