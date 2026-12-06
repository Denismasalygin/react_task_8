import { useState } from "react";
import type { ChangeEvent } from "react";

import { ALLOWED_AVATAR_TYPES, MAX_AVATAR_SIZE } from "./profileEdit.constants";
import type { ProfileEditData } from "./profileEdit.types";

export function useProfileEdit() {
  const [firstName, setFirstName] = useState("Konstantin");
  const [lastName, setLastName] = useState("Melnikov");
  const [department, setDepartment] = useState("Engineering");
  const [position, setPosition] = useState("Frontend Developer");
  const [avatar, setAvatar] = useState<string | null>(null);
  const [avatarError, setAvatarError] = useState("");

  const handleAvatarChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!ALLOWED_AVATAR_TYPES.includes(file.type)) {
      setAvatarError("Only PNG, JPEG and GIF images are allowed.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_AVATAR_SIZE) {
      setAvatarError("Image size must not exceed 500 KB.");
      event.target.value = "";
      return;
    }

    setAvatarError("");
    setAvatar(URL.createObjectURL(file));
  };

  const handleUpdate = () => {
    const profileData: ProfileEditData = {
      firstName,
      lastName,
      department,
      position,
      avatar,
    };

    console.log(profileData);
  };

  return {
    firstName,
    lastName,
    department,
    position,
    avatar,
    avatarError,
    setFirstName,
    setLastName,
    setDepartment,
    setPosition,
    handleAvatarChange,
    handleUpdate,
  };
}
