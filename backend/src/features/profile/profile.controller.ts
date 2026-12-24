import type { ProfileNames } from "./profile.controller.type";
import type { Request, Response } from "express";
import fs from "fs/promises";
import path from "path";

import { createProfile, getProfileByUserId, updateProfile } from "./profile.service";

const deleteUploadedFile = async (filename?: string) => {
  if (!filename) return;

  try {
    await fs.unlink(filename);
  } catch (error) {
    console.error("Failed to delete uploaded file:", error);
  }
};

const deletePreviousAvatar = async (avatar: string | null) => {
  if (!avatar?.startsWith("/uploads/avatars/")) return;

  const filename = path.basename(avatar);
  const filePath = path.resolve(process.cwd(), "uploads", "avatars", filename);

  await deleteUploadedFile(filePath);
};

const formatProfile = <T extends ProfileNames>(profile: T) => ({
  ...profile,
  full_name: [profile.first_name, profile.last_name].filter(Boolean).join(" "),
});

const parseOptionalId = (value: unknown): string | null | undefined | false => {
  if (value === undefined) return undefined;
  if (typeof value !== "string") return false;

  return value.trim() || null;
};

export const getProfileController = async (req: Request, res: Response) => {
  try {
    const profile = await getProfileByUserId(req.userId!);

    if (!profile) {
      res.status(404).json({ message: "Profile not found" });
      return;
    }

    res.status(200).json({ profile: formatProfile(profile) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const createProfileController = async (req: Request, res: Response) => {
  try {
    const { first_name, last_name, avatar } = req.body;

    if (
      typeof first_name !== "string" ||
      !first_name.trim() ||
      typeof last_name !== "string" ||
      !last_name.trim()
    ) {
      res.status(400).json({
        message: "First name and last name are required",
      });
      return;
    }

    const profile = await createProfile(req.userId!, {
      first_name: first_name.trim(),
      last_name: last_name.trim(),
      avatar: typeof avatar === "string" ? avatar : null,
    });

    res.status(201).json({ profile: formatProfile(profile) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateProfileController = async (req: Request, res: Response) => {
  const uploadedFilePath = req.file?.path;

  try {
    const { first_name, last_name, department_id, position_id } = req.body;

    if (first_name !== undefined && (typeof first_name !== "string" || !first_name.trim())) {
      await deleteUploadedFile(uploadedFilePath);
      res.status(400).json({ message: "Invalid first name" });
      return;
    }

    if (last_name !== undefined && (typeof last_name !== "string" || !last_name.trim())) {
      await deleteUploadedFile(uploadedFilePath);
      res.status(400).json({ message: "Invalid last name" });
      return;
    }

    const departmentId = parseOptionalId(department_id);
    const positionId = parseOptionalId(position_id);

    if (departmentId === false || positionId === false) {
      await deleteUploadedFile(uploadedFilePath);
      res.status(400).json({
        message: "Invalid department or position",
      });
      return;
    }

    const currentProfile = await getProfileByUserId(req.userId!);

    if (!currentProfile) {
      await deleteUploadedFile(uploadedFilePath);
      res.status(404).json({ message: "Profile not found" });
      return;
    }

    const nextFirstName = first_name?.trim() ?? currentProfile.first_name;
    const nextLastName = last_name?.trim() ?? currentProfile.last_name;

    const avatar = req.file ? `/uploads/avatars/${req.file.filename}` : currentProfile.avatar;

    const profile = await updateProfile(req.userId!, {
      first_name: nextFirstName,
      last_name: nextLastName,
      ...(req.file && { avatar }),
      ...(departmentId !== undefined && {
        department_id: departmentId,
      }),
      ...(positionId !== undefined && {
        position_id: positionId,
      }),
    });

    if (req.file && currentProfile.avatar !== avatar) {
      await deletePreviousAvatar(currentProfile.avatar);
    }

    res.status(200).json({ profile: formatProfile(profile) });
  } catch (error) {
    await deleteUploadedFile(uploadedFilePath);
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
