"use client";

import { useState } from "react";

import { CircularProgress } from "@mui/material";

import type { CvSkillsSectionProps } from "@/entities/skill/skills.type";

import { useCvSkillsData } from "../model/useCvSkillsData";
import { useSkillsForm } from "@/entities/skill/useSkillsForm";
import { SkillEditor } from "@/entities/skill/SkillEditor";
import { useCvSkillsSave } from "../model/useCvSkillsSave";
import { useCvSkillsRemoval } from "../model/useCvSkillsRemoval";
import { useCvSkillsSubmission } from "../model/useCvSkillsSubmission";

export function CvSkillsSection({ cvId, groups, setGroups, isEditable }: CvSkillsSectionProps) {
  const [actionError, setActionError] = useState<string | null>(null);

  const submission = useCvSkillsSubmission();

  const data = useCvSkillsData({
    cvId,
    setGroups,
  });

  const removal = useCvSkillsRemoval({
    cvId,
    categories: data.categories,
    setGroups,
    submission,
    setError: setActionError,
  });

  const form = useSkillsForm({
    groups,
    isEditable,
    isRemoving: removal.isRemoving,
    isLoading: data.isLoading,
    isSubmitting: submission.isSubmitting,
    setError: setActionError,
  });

  const save = useCvSkillsSave({
    cvId,
    data: {
      skillCatalog: data.skillCatalog,
      categories: data.categories,
    },
    form: {
      modalMode: form.modalMode,
      selectedSkillId: form.selectedSkillId,
      selectedMastery: form.selectedMastery,
      editingSkillId: form.editingSkill?.id ?? null,
    },
    submission,
    setGroups,
    callbacks: {
      setError: setActionError,
      onSuccess: form.handlers.resetAfterSave,
    },
  });

  if (data.isLoading) return <CircularProgress />;
  return (
    <SkillEditor
      isEditable={isEditable}
      groups={groups}
      catalog={data.skillCatalog}
      form={form}
      removal={removal}
      isSubmitting={submission.isSubmitting}
      onConfirm={save.handleConfirm}
      error={actionError ?? data.error}
    />
  );
}
