import { useState } from "react";
import { useTranslations } from "next-intl";

import { apiFetch } from "@/shared/lib/api";
import { createProfile, updateProfile } from "../api/profile.api";
import type { UseProfileSaveOptions } from "./useProfileSave.type";

export function useProfileSave({
  userId,
  isEditable,
  isOwnProfile,
  currentUser,
  profile,
  form,
  actions,
}: UseProfileSaveOptions) {
  const t = useTranslations("Profile");

  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  const handleUpdate = async () => {
    if (!isEditable || !profile.profileUser) return;

    if (!form.firstName.trim() || !form.lastName.trim()) {
      setSaveError(t("requiredFieldsError"));
      return;
    }

    if (isSaving) return;

    setIsSaving(true);
    setSaveError("");

    try {
      const first_name = form.firstName.trim();
      const last_name = form.lastName.trim();

      const selectedDepartment =
        profile.departments.find((item) => item.id === form.departmentId) ?? null;

      const selectedPosition =
        profile.positions.find((item) => item.id === form.positionId) ?? null;

      if (isOwnProfile) {
        if (!currentUser) {
          throw new Error(t("saveError"));
        }

        const formData = new FormData();

        formData.append("first_name", first_name);
        formData.append("last_name", last_name);
        formData.append("department_id", form.departmentId);
        formData.append("position_id", form.positionId);

        if (form.avatarFile) {
          formData.append("avatar", form.avatarFile);
        }

        if (!profile.profileUser.profile) {
          await createProfile({ first_name, last_name });
        }

        const updatedProfile = await updateProfile(formData);

        const updatedUser = {
          ...currentUser,
          department: selectedDepartment,
          position: selectedPosition,
          profile: {
            first_name: updatedProfile.first_name,
            last_name: updatedProfile.last_name,
            full_name: updatedProfile.full_name,
            avatar: updatedProfile.avatar,
          },
        };

        actions.setUser(updatedUser);

        await profile.loadProfile();
      } else {
        const response = await apiFetch(`/users/${encodeURIComponent(userId)}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: form.email.trim(),
            first_name,
            last_name,
            department_id: form.departmentId || null,
            position_id: form.positionId || null,
          }),
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to update employee");
        }

        await profile.loadProfile();
      }

      actions.resetDraft();
      actions.resetAvatar();
    } catch (error) {
      setSaveError(error instanceof Error && error.message ? error.message : t("saveError"));
    } finally {
      setIsSaving(false);
    }
  };

  return {
    isSaving,
    saveError,
    handleUpdate,
  };
}
