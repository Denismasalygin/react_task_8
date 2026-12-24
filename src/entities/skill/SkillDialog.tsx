"use client";

import { Button, CircularProgress } from "@mui/material";
import { Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import { Stack, Typography } from "@mui/material";

import { useTranslations } from "next-intl";

import { MASTERY_OPTIONS } from "@/entities/skill/skills.constants";

import { SkillMastery } from "@/entities/skill/skills.type";
import type { SkillEditorProps } from "./skills.type";
import styles from "./skillsSection.module.css";
export function SkillDialog({
  form,
  isSubmitting,
  onConfirm,
  error,
  catalog: availableSkills,
}: Pick<SkillEditorProps, "form" | "isSubmitting" | "onConfirm" | "error" | "catalog">) {
  const t = useTranslations("Skills");
  const noSkills = form.modalMode === "add" && availableSkills.length === 0;
  return (
    <Dialog
      open={form.modalMode !== null}
      onClose={form.handlers.handleClose}
      fullWidth
      maxWidth="xs"
      classes={{ paper: styles.dialog }}
    >
      <DialogTitle className={styles.dialogTitle}>
        {form.modalMode === "add" ? t("add") : t("update")}
      </DialogTitle>

      <DialogContent>
        {error && (
          <Typography color="error" role="alert">
            {error}
          </Typography>
        )}
        <Stack spacing="var(--spacing-2xl)" className={styles.dialogContent}>
          <FormControl fullWidth>
            <InputLabel id="cv-skill-label" shrink={noSkills || undefined}>
              {t("skill")}
            </InputLabel>

            <Select
              labelId="cv-skill-label"
              value={form.selectedSkillId}
              label={t("skill")}
              displayEmpty={noSkills}
              renderValue={noSkills ? () => t("noOptions") : undefined}
              disabled={noSkills || form.modalMode === "update" || isSubmitting}
              onChange={(event) => form.handlers.setSelectedSkillId(event.target.value)}
            >
              {form.modalMode === "add"
                ? availableSkills.map((skill) => (
                    <MenuItem key={skill.id} value={skill.name}>
                      {skill.name}
                    </MenuItem>
                  ))
                : form.editingSkill && (
                    <MenuItem value={form.editingSkill.name}>{form.editingSkill.name}</MenuItem>
                  )}
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel id="cv-mastery-label">{t("mastery")}</InputLabel>

            <Select
              labelId="cv-mastery-label"
              value={form.selectedMastery}
              label={t("mastery")}
              disabled={isSubmitting || noSkills}
              onChange={(event) =>
                form.handlers.setSelectedMastery(event.target.value as SkillMastery | "")
              }
            >
              {MASTERY_OPTIONS.map((mastery) => (
                <MenuItem key={mastery} value={mastery}>
                  {t(`masteryLevels.${mastery}`)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>
      </DialogContent>

      <DialogActions className={styles.modalActions}>
        <Button
          variant="outlined"
          onClick={form.handlers.handleClose}
          disabled={isSubmitting}
          className={styles.cancelButton}
        >
          {t("cancel")}
        </Button>

        <Button
          variant="contained"
          onClick={onConfirm}
          disabled={!form.canConfirm}
          className={styles.confirmButton}
        >
          {isSubmitting ? <CircularProgress size={20} color="inherit" /> : t("confirm")}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
