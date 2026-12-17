"use client";

import {
  Box,
  Button,
  ButtonBase,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  LinearProgress,
  MenuItem,
  Select,
  Stack,
  Typography,
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import { useTranslations } from "next-intl";

import { MASTERY_LEVELS, MASTERY_OPTIONS } from "@/features/skills/model/skills.constants";

import { SkillMastery } from "@/features/skills/model/skills.types";
import type { CvSkillsSectionProps } from "@/features/skills/model/skills.types";

import { useCvSkills } from "../model/useCvSkills";

import styles from "@/features/skills/ui/skillsSection.module.css";

export function CvSkillsSection({ cvId, groups, setGroups }: CvSkillsSectionProps) {
  const t = useTranslations("Skills");

  const {
    groups: currentGroups,
    modalMode,
    selectedSkillId,
    selectedMastery,
    editingSkill,
    availableSkills,
    isRemoving,
    selectedForRemoval,
    canConfirm,
    isLoading,
    isSubmitting,
    error,
    handleAdd,
    handleEdit,
    handleClose,
    handleConfirm,
    handleStartRemoving,
    handleCancelRemoving,
    handleToggleRemoval,
    handleDelete,
    setSelectedSkillId,
    setSelectedMastery,
  } = useCvSkills(cvId, groups, setGroups);

  const getMasteryClass = (mastery: SkillMastery) => {
    switch (mastery) {
      case SkillMastery.Novice:
        return styles.progressBarNovice;
      case SkillMastery.Advanced:
        return styles.progressBarAdvanced;
      case SkillMastery.Competent:
        return styles.progressBarCompetent;
      case SkillMastery.Expert:
        return styles.progressBarExpert;
      case SkillMastery.Master:
        return styles.progressBarMaster;
      default:
        return styles.progressBarEmpty;
    }
  };

  if (isLoading) {
    return (
      <Box className={styles.skillsPage}>
        <Box className={styles.content}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              padding: 4,
            }}
          >
            <CircularProgress />
          </Box>
        </Box>
      </Box>
    );
  }

  return (
    <Box className={styles.skillsPage}>
      <Box className={styles.content}>
        {error && (
          <Typography color="error" role="alert">
            {error}
          </Typography>
        )}

        {currentGroups.map((group) => (
          <Box key={group.id} className={styles.group}>
            <Typography className={styles.groupTitle}>{group.title}</Typography>

            <Stack className={styles.skillList}>
              {group.skills.map((skill) => {
                const isSelected = selectedForRemoval.includes(skill.id);
                const level = isSelected ? 0 : MASTERY_LEVELS[skill.mastery];

                return (
                  <ButtonBase
                    key={skill.id}
                    className={styles.skill}
                    onClick={() => (isRemoving ? handleToggleRemoval(skill.id) : handleEdit(skill))}
                    disabled={isSubmitting}
                    disableRipple
                  >
                    <LinearProgress
                      variant="determinate"
                      value={level}
                      className={styles.progress}
                      classes={{
                        bar: isSelected ? styles.progressBarEmpty : getMasteryClass(skill.mastery),
                      }}
                      aria-label={`${skill.name}: ${t(`masteryLevels.${skill.mastery}`)}`}
                    />

                    <Typography className={styles.skillName}>{skill.name}</Typography>
                  </ButtonBase>
                );
              })}
            </Stack>
          </Box>
        ))}

        <Stack className={styles.actions}>
          <Button
            variant="outlined"
            onClick={isRemoving ? handleCancelRemoving : handleAdd}
            disabled={isSubmitting}
            className={styles.actionButton}
          >
            {isRemoving ? t("cancel") : t("add")}
          </Button>

          <Button
            variant="contained"
            onClick={isRemoving ? handleDelete : handleStartRemoving}
            disabled={isSubmitting || (isRemoving && selectedForRemoval.length === 0)}
            startIcon={<DeleteIcon />}
            className={styles.deleteButton}
          >
            {isRemoving ? (
              <>
                {t("removeSelected")}
                <span className={styles.deleteCount}>{selectedForRemoval.length}</span>
              </>
            ) : (
              t("remove")
            )}
          </Button>
        </Stack>
      </Box>

      <Dialog
        open={modalMode !== null}
        onClose={handleClose}
        fullWidth
        maxWidth="xs"
        classes={{ paper: styles.dialog }}
      >
        <DialogTitle className={styles.dialogTitle}>
          {modalMode === "add" ? t("add") : t("update")}
        </DialogTitle>

        <DialogContent>
          <Stack spacing={3} className={styles.dialogContent}>
            <FormControl fullWidth>
              <InputLabel id="cv-skill-label">{t("skill")}</InputLabel>

              <Select
                labelId="cv-skill-label"
                value={selectedSkillId}
                label={t("skill")}
                disabled={modalMode === "update" || isSubmitting}
                onChange={(event) => setSelectedSkillId(event.target.value)}
              >
                {modalMode === "add"
                  ? availableSkills.map((skill) => (
                      <MenuItem key={skill.id} value={skill.name}>
                        {skill.name}
                      </MenuItem>
                    ))
                  : editingSkill && (
                      <MenuItem value={editingSkill.name}>{editingSkill.name}</MenuItem>
                    )}
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel id="cv-mastery-label">{t("mastery")}</InputLabel>

              <Select
                labelId="cv-mastery-label"
                value={selectedMastery}
                label={t("mastery")}
                disabled={isSubmitting}
                onChange={(event) => setSelectedMastery(event.target.value as SkillMastery | "")}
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
            onClick={handleClose}
            disabled={isSubmitting}
            className={styles.cancelButton}
          >
            {t("cancel")}
          </Button>

          <Button
            variant="contained"
            onClick={handleConfirm}
            disabled={!canConfirm}
            className={styles.confirmButton}
          >
            {isSubmitting ? <CircularProgress size={20} color="inherit" /> : t("confirm")}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
