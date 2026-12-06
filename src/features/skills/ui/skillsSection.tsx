"use client";

import {
  Box,
  Button,
  ButtonBase,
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
import { useTheme } from "@mui/material/styles";

import { MASTERY_LEVELS, MASTERY_OPTIONS } from "../model/skills.constants";
import { useSkillsSection } from "../model/useSkillsSection";
import type { SkillsSectionProps, SkillMastery } from "../model/skills.types";

import styles from "./skillsSection.module.css";

export function SkillsSection({ isEditable }: SkillsSectionProps) {
  const theme = useTheme();

  const {
    groups,
    modalMode,
    selectedSkillId,
    selectedMastery,
    editingSkill,
    availableSkills,
    isRemoving,
    selectedForRemoval,
    canConfirm,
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
  } = useSkillsSection(isEditable);

  const getMasteryClass = (mastery: SkillMastery) => {
    switch (mastery) {
      case "Novice":
        return styles.progressBarNovice;
      case "Advanced":
        return styles.progressBarAdvanced;
      case "Competent":
        return styles.progressBarCompetent;
      case "Expert":
        return styles.progressBarExpert;
      case "Master":
        return styles.progressBarMaster;
      default:
        return styles.progressBarEmpty;
    }
  };

  return (
    <Box
      className={styles.skillsPage}
      sx={{
        color: "text.primary",
        "--skills-text": theme.palette.text.primary,
        "--skills-muted": theme.palette.text.secondary,
        "--skills-track": theme.palette.action.disabledBackground,
        "--skills-delete": theme.palette.mode === "dark" ? "#b03a3e" : "#c62828",
      }}
    >
      <Box className={styles.content}>
        {groups.map((group) => (
          <Box key={group.id} className={styles.group}>
            <Typography className={styles.groupTitle}>{group.title}</Typography>

            <Stack className={styles.skillList}>
              {group.skills.map((skill) => {
                const isSelected = selectedForRemoval.includes(skill.id);
                const level = isSelected ? 0 : (MASTERY_LEVELS[skill.mastery] ?? 0);

                return (
                  <ButtonBase
                    key={skill.id}
                    className={styles.skill}
                    disabled={!isEditable}
                    onClick={() => (isRemoving ? handleToggleRemoval(skill.id) : handleEdit(skill))}
                    disableRipple
                    sx={{
                      alignItems: "center",
                      justifyContent: "flex-start",
                      gap: "12px",
                      width: "162px",
                      color: "inherit",
                      textAlign: "left",
                      cursor: isEditable ? "pointer" : "default",
                    }}
                  >
                    <LinearProgress
                      variant="determinate"
                      value={level}
                      className={styles.progress}
                      classes={{
                        bar: isSelected ? styles.progressBarEmpty : getMasteryClass(skill.mastery),
                      }}
                      aria-label={`${skill.name}: ${skill.mastery}`}
                    />

                    <Typography className={styles.skillName}>{skill.name}</Typography>
                  </ButtonBase>
                );
              })}
            </Stack>
          </Box>
        ))}

        {isEditable && (
          <Stack className={styles.actions}>
            <Button
              variant="outlined"
              onClick={isRemoving ? handleCancelRemoving : handleAdd}
              className={styles.actionButton}
            >
              {isRemoving ? "Cancel" : "Add skill"}
            </Button>

            <Button
              variant="contained"
              onClick={isRemoving ? handleDelete : handleStartRemoving}
              disabled={isRemoving && selectedForRemoval.length === 0}
              startIcon={<DeleteIcon />}
              className={styles.deleteButton}
            >
              {isRemoving ? (
                <>
                  Remove
                  <span className={styles.deleteCount}>{selectedForRemoval.length}</span>
                </>
              ) : (
                "Remove skills"
              )}
            </Button>
          </Stack>
        )}
      </Box>

      <Dialog open={modalMode !== null} onClose={handleClose} fullWidth maxWidth="xs">
        <DialogTitle>{modalMode === "add" ? "Add skill" : "Update skill"}</DialogTitle>

        <DialogContent>
          <Stack spacing={3} sx={{ pt: 1 }}>
            <FormControl fullWidth>
              <InputLabel id="skill-label">Skill</InputLabel>

              <Select
                labelId="skill-label"
                value={selectedSkillId}
                label="Skill"
                disabled={modalMode === "update"}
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
              <InputLabel id="mastery-label">Skill mastery</InputLabel>

              <Select
                labelId="mastery-label"
                value={selectedMastery}
                label="Skill mastery"
                onChange={(event) => setSelectedMastery(event.target.value as SkillMastery | "")}
              >
                {MASTERY_OPTIONS.map((mastery) => (
                  <MenuItem key={mastery} value={mastery}>
                    {mastery}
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
            sx={{
              minWidth: 120,
              height: 40,
              borderRadius: "20px",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.06em",
              color: theme.palette.text.secondary,
              borderColor: theme.palette.text.secondary,
              backgroundColor: "transparent",
              boxShadow: "none",
              "&:hover": {
                color: theme.palette.text.primary,
                borderColor: theme.palette.text.primary,
                backgroundColor: theme.palette.action.hover,
              },
            }}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleConfirm}
            disabled={!canConfirm}
            sx={{
              minWidth: 120,
              height: 40,
              borderRadius: "20px",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.06em",
              color: "#fff",
              backgroundColor: "#b03a3e",
              boxShadow: "none",
              "&:hover": {
                backgroundColor: "#922f33",
                boxShadow: "none",
              },
              "&.Mui-disabled": {
                color: "#fff",
                backgroundColor: "#b03a3e",
                opacity: 0.45,
              },
            }}
          >
            {modalMode === "add" ? "Confirm" : "Update"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
