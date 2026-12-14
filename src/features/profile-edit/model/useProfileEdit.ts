import { useCallback, useEffect, useState } from "react";
import type { ChangeEvent } from "react";
import { useLocale, useTranslations } from "next-intl";

import { useAuthStore } from "@/features/auth/model/auth.store";
import { getDepartments } from "@/features/employees/api/getDepartments";
import { getPositions } from "@/features/employees/api/getPositions";
import { getUserById } from "@/features/employees/api/getUserById";
import type { EmployeeProfile } from "@/features/employees/api/getUserById";
import { apiFetch } from "@/shared/lib/api";

import { createProfile, updateProfile } from "../api/profile.api";

import { ALLOWED_AVATAR_TYPES, MAX_AVATAR_SIZE } from "./profileEdit.constants";

import type { Department } from "@/features/employees/api/getDepartments";
import type { Position } from "@/features/employees/api/getPositions";

export function useProfileEdit(userId: string) {
  const currentUser = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);

  const isOwnProfile = currentUser?.id === userId;

  const locale = useLocale();
  const t = useTranslations("Profile");

  const [profileUser, setProfileUser] = useState<EmployeeProfile | null>(null);

  const [firstNameDraft, setFirstNameDraft] = useState<string | null>(null);
  const [lastNameDraft, setLastNameDraft] = useState<string | null>(null);

  const [departments, setDepartments] = useState<Department[]>([]);
  const [positions, setPositions] = useState<Position[]>([]);

  const [departmentIdDraft, setDepartmentIdDraft] = useState<string | null>(null);
  const [positionIdDraft, setPositionIdDraft] = useState<string | null>(null);

  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  const [avatarError, setAvatarError] = useState("");
  const [saveError, setSaveError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const loadProfile = useCallback(async () => {
    const data = await getUserById(userId);
    setProfileUser(data);
  }, [userId]);

  useEffect(() => {
    let isActive = true;

    const load = async () => {
      try {
        const [userData, departmentsData, positionsData] = await Promise.all([
          getUserById(userId),
          getDepartments(),
          getPositions(),
        ]);

        if (!isActive) return;

        setProfileUser(userData);
        setDepartments(departmentsData);
        setPositions(positionsData);
      } catch (error) {
        console.error("Failed to load employee profile:", error);

        if (isActive) {
          setSaveError("Failed to load employee profile");
        }
      }
    };

    void load();

    return () => {
      isActive = false;
    };
  }, [userId]);

  useEffect(() => {
    return () => {
      if (avatarPreview?.startsWith("blob:")) {
        URL.revokeObjectURL(avatarPreview);
      }
    };
  }, [avatarPreview]);

  const firstName = firstNameDraft ?? profileUser?.profile?.first_name ?? "";
  const lastName = lastNameDraft ?? profileUser?.profile?.last_name ?? "";

  const departmentId = departmentIdDraft ?? profileUser?.department?.id ?? "";
  const positionId = positionIdDraft ?? profileUser?.position?.id ?? "";

  const department = departments.find((item) => item.id === departmentId)?.name ?? "";
  const position = positions.find((item) => item.id === positionId)?.name ?? "";

  const avatar = avatarPreview ?? profileUser?.profile?.avatar ?? null;

  const handleAvatarChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!ALLOWED_AVATAR_TYPES.includes(file.type)) {
      setAvatarError(t("avatarTypeError"));
      event.target.value = "";
      return;
    }

    if (file.size > MAX_AVATAR_SIZE) {
      setAvatarError(t("avatarSizeError"));
      event.target.value = "";
      return;
    }

    setAvatarError("");
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
    event.target.value = "";
  };

  const handleUpdate = async () => {
    if (!profileUser) return;

    if (!firstName.trim() || !lastName.trim()) {
      setSaveError(t("requiredFieldsError"));
      return;
    }

    setIsSaving(true);
    setSaveError("");

    try {
      const first_name = firstName.trim();
      const last_name = lastName.trim();

      const selectedDepartment = departments.find((item) => item.id === departmentId) ?? null;
      const selectedPosition = positions.find((item) => item.id === positionId) ?? null;

      if (isOwnProfile) {
        const formData = new FormData();

        formData.append("first_name", first_name);
        formData.append("last_name", last_name);
        formData.append("department_id", departmentId);
        formData.append("position_id", positionId);

        if (avatarFile) {
          formData.append("avatar", avatarFile);
        }

        if (!profileUser.profile) {
          await createProfile({ first_name, last_name });
        }

        const updatedProfile = await updateProfile(formData);

        const updatedUser = {
          ...currentUser!,
          department: selectedDepartment,
          position: selectedPosition,
          profile: {
            first_name: updatedProfile.first_name,
            last_name: updatedProfile.last_name,
            full_name: updatedProfile.full_name,
            avatar: updatedProfile.avatar,
          },
        };

        setUser(updatedUser);
      } else {
        const response = await apiFetch(`/users/${userId}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            first_name,
            last_name,
            department_id: departmentId || null,
            position_id: positionId || null,
          }),
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to update employee");
        }

        await loadProfile();
      }

      setFirstNameDraft(null);
      setLastNameDraft(null);
      setDepartmentIdDraft(null);
      setPositionIdDraft(null);
      setAvatarFile(null);
      setAvatarPreview(null);
    } catch (error) {
      setSaveError(error instanceof Error && error.message ? error.message : t("saveError"));
    } finally {
      setIsSaving(false);
    }
  };

  const fullName = [firstName, lastName].filter(Boolean).join(" ") || profileUser?.email || "";

  const memberSince = profileUser?.created_at
    ? new Date(profileUser.created_at).toLocaleDateString(locale === "ru" ? "ru-RU" : "en-US", {
        month: "long",
        year: "numeric",
      })
    : "";

  return {
    firstName,
    lastName,
    department,
    position,
    departmentId,
    positionId,
    departments,
    positions,
    avatar,
    avatarError,
    saveError,
    isSaving,
    fullName,
    email: profileUser?.email ?? "",
    memberSince,
    setFirstName: setFirstNameDraft,
    setLastName: setLastNameDraft,
    setDepartmentId: setDepartmentIdDraft,
    setPositionId: setPositionIdDraft,
    handleAvatarChange,
    handleUpdate,
  };
}
