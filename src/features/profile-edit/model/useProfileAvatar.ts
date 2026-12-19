import { useEffect, useState } from "react";
import type { ChangeEvent } from "react";
import { useTranslations } from "next-intl";

import { ALLOWED_AVATAR_TYPES, MAX_AVATAR_SIZE } from "./profileEdit.constants";

export function useProfileAvatar() {
  const t = useTranslations("Profile");

  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [avatarError, setAvatarError] = useState("");

  useEffect(() => {
    return () => {
      if (avatarPreview?.startsWith("blob:")) {
        URL.revokeObjectURL(avatarPreview);
      }
    };
  }, [avatarPreview]);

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

  const resetAvatar = () => {
    setAvatarFile(null);
    setAvatarPreview(null);
    setAvatarError("");
  };

  return {
    state: { avatarFile, avatarPreview, avatarError },
    handlers: { handleAvatarChange, resetAvatar },
  };
}
