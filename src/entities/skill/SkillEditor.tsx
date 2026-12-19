"use client";
import AddIcon from "@mui/icons-material/Add";

import { useMemo } from "react";

import { Box, Button, ButtonBase } from "@mui/material";

import { LinearProgress } from "@mui/material";
import { Stack, Typography } from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import { useTranslations } from "next-intl";

import { MASTERY_LEVELS } from "@/entities/skill/skills.constants";

import { SkillMastery } from "@/entities/skill/skills.type";
import type { SkillEditorProps } from "./skills.type";
import styles from "./skillsSection.module.css";
import { SkillDialog } from "./SkillDialog";
export function SkillEditor({
  groups,
  catalog,
  form,
  removal,
  onConfirm,
  isSubmitting,
  isEditable = true,
  error,
  showTitle,
}: SkillEditorProps) {
  const t = useTranslations("Skills");
  const allSkills = useMemo(() => groups.flatMap((group) => group.skills), [groups]);

  const availableSkills = useMemo(
    () =>
      catalog.filter(
        (catalogSkill) => !allSkills.some((skill) => skill.name === catalogSkill.name),
      ),
    [catalog, allSkills],
  );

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

  return (
    <Box className={styles.skillsPage}>
      <Box className={styles.content}>
        {error && !form.modalMode && (
          <Typography color="error" role="alert">
            {error}
          </Typography>
        )}

        {showTitle && (
          <Typography component="h1" className="pageTitle">
            {t("title")}
          </Typography>
        )}
        <Box className={styles.groups}>
          {groups.map((group) => (
            <Box key={group.id} className={styles.group}>
              <Typography className={styles.groupTitle}>{group.title}</Typography>

              <Stack className={styles.skillList}>
                {group.skills.map((skill) => {
                  const isSelected = removal.selectedForRemoval.includes(skill.id);
                  const level = isSelected ? 0 : MASTERY_LEVELS[skill.mastery];

                  return (
                    <ButtonBase
                      key={skill.id}
                      className={styles.skill}
                      onClick={() =>
                        removal.isRemoving
                          ? removal.handleToggleRemoval(skill.id)
                          : form.handlers.handleEdit(skill)
                      }
                      disabled={!isEditable || isSubmitting}
                      disableRipple
                    >
                      <LinearProgress
                        variant="determinate"
                        value={level}
                        className={styles.progress}
                        classes={{
                          bar: isSelected
                            ? styles.progressBarEmpty
                            : getMasteryClass(skill.mastery),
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
        </Box>
        {isEditable && (
          <Stack className={styles.actions}>
            <Button
              variant="outlined"
              startIcon={removal.isRemoving ? undefined : <AddIcon className={styles.addIcon} />}
              onClick={removal.isRemoving ? removal.handleCancelRemoving : form.handlers.handleAdd}
              disabled={isSubmitting}
              className={styles.actionButton}
            >
              {removal.isRemoving ? t("cancel") : t("add")}
            </Button>

            <Button
              variant="contained"
              onClick={removal.isRemoving ? removal.handleDelete : removal.handleStartRemoving}
              disabled={
                isSubmitting || (removal.isRemoving && removal.selectedForRemoval.length === 0)
              }
              startIcon={<DeleteIcon />}
              className={styles.deleteButton}
            >
              {removal.isRemoving ? (
                <>
                  {t("removeSelected")}
                  <span className={styles.deleteCount}>{removal.selectedForRemoval.length}</span>
                </>
              ) : (
                t("remove")
              )}
            </Button>
          </Stack>
        )}
      </Box>

      <SkillDialog
        form={form}
        isSubmitting={isSubmitting}
        onConfirm={onConfirm}
        error={error}
        catalog={availableSkills}
      />
    </Box>
  );
}
