"use client";

import { useState } from "react";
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
import styles from "./skillsSection.module.css";

interface ProfileSkill {
  id: string;
  name: string;
  mastery: string;
}

interface SkillGroup {
  id: string;
  title: string;
  skills: ProfileSkill[];
}

interface SkillCatalogItem {
  id: string;
  name: string;
  categoryId: string;
}

interface SkillsSectionProps {
  isEditable: boolean;
}

const masteryOptions = ["Novice", "Advanced", "Competent", "Expert", "Master"];

const masteryLevels: Record<string, number> = {
  Novice: 20,
  Advanced: 40,
  Competent: 60,
  Expert: 80,
  Master: 100,
};

const skillCatalog: SkillCatalogItem[] = [
  { id: "js", name: "JavaScript", categoryId: "programming" },
  { id: "ts", name: "TypeScript", categoryId: "programming" },
  { id: "python", name: "Python", categoryId: "programming" },
  { id: "html", name: "HTML5", categoryId: "frontend" },
  { id: "css", name: "CSS3", categoryId: "frontend" },
  { id: "react", name: "React", categoryId: "frontend" },
  { id: "next", name: "Next.js", categoryId: "frontend" },
];

const initialGroups: SkillGroup[] = [
  {
    id: "programming",
    title: "Programming languages",
    skills: [
      { id: "1", name: "JavaScript", mastery: "Master" },
      { id: "2", name: "TypeScript", mastery: "Expert" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      { id: "3", name: "HTML5", mastery: "Master" },
      { id: "4", name: "CSS3", mastery: "Master" },
      { id: "5", name: "React", mastery: "Master" },
    ],
  },
];

type ModalMode = "add" | "update" | null;

export function SkillsSection({ isEditable }: SkillsSectionProps) {
  const theme = useTheme();

  const [groups, setGroups] = useState(initialGroups);
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [selectedSkillId, setSelectedSkillId] = useState("");
  const [selectedMastery, setSelectedMastery] = useState("");
  const [editingSkillId, setEditingSkillId] = useState<string | null>(null);

  const [isRemoving, setIsRemoving] = useState(false);
  const [selectedForRemoval, setSelectedForRemoval] = useState<string[]>([]);

  const allSkills = groups.flatMap((group) => group.skills);

  const availableSkills = skillCatalog.filter(
    (catalogSkill) => !allSkills.some((skill) => skill.name === catalogSkill.name),
  );

  const editingSkill = allSkills.find((skill) => skill.id === editingSkillId);

  const handleAdd = () => {
    setSelectedSkillId("");
    setSelectedMastery("");
    setEditingSkillId(null);
    setModalMode("add");
  };

  const handleEdit = (skill: ProfileSkill) => {
    if (!isEditable || isRemoving) return;

    setEditingSkillId(skill.id);
    setSelectedSkillId(skill.name);
    setSelectedMastery(skill.mastery);
    setModalMode("update");
  };

  const handleClose = () => {
    setModalMode(null);
    setEditingSkillId(null);
  };

  const handleConfirm = () => {
    if (modalMode === "add") {
      const catalogSkill = skillCatalog.find((skill) => skill.name === selectedSkillId);

      if (!catalogSkill || !selectedMastery) return;

      setGroups((previousGroups) =>
        previousGroups.map((group) =>
          group.id === catalogSkill.categoryId
            ? {
                ...group,
                skills: [
                  ...group.skills,
                  {
                    id: `skill-${Date.now()}`,
                    name: catalogSkill.name,
                    mastery: selectedMastery,
                  },
                ],
              }
            : group,
        ),
      );
    }

    if (modalMode === "update" && editingSkillId) {
      setGroups((previousGroups) =>
        previousGroups.map((group) => ({
          ...group,
          skills: group.skills.map((skill) =>
            skill.id === editingSkillId ? { ...skill, mastery: selectedMastery } : skill,
          ),
        })),
      );
    }

    handleClose();
  };

  const handleStartRemoving = () => {
    setIsRemoving(true);
    setSelectedForRemoval([]);
  };

  const handleCancelRemoving = () => {
    setIsRemoving(false);
    setSelectedForRemoval([]);
  };

  const handleToggleRemoval = (skillId: string) => {
    setSelectedForRemoval((previous) =>
      previous.includes(skillId) ? previous.filter((id) => id !== skillId) : [...previous, skillId],
    );
  };

  const handleDelete = () => {
    if (selectedForRemoval.length === 0) return;

    setGroups((previousGroups) =>
      previousGroups.map((group) => ({
        ...group,
        skills: group.skills.filter((skill) => !selectedForRemoval.includes(skill.id)),
      })),
    );

    setSelectedForRemoval([]);
    setIsRemoving(false);
  };

  const isUpdateChanged =
    modalMode === "update" &&
    editingSkill !== undefined &&
    selectedMastery !== editingSkill.mastery;

  const canConfirm =
    modalMode === "add" ? Boolean(selectedSkillId && selectedMastery) : Boolean(isUpdateChanged);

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
                const level = isSelected ? 0 : (masteryLevels[skill.mastery] ?? 0);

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
                        bar:
                          level === 0
                            ? styles.progressBarEmpty
                            : level === 100
                              ? styles.progressBarFull
                              : styles.progressBarPartial,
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
                onChange={(event) => setSelectedMastery(event.target.value)}
              >
                {masteryOptions.map((mastery) => (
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
