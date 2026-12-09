import type { Request, Response } from "express";
import { createProfile, getProfileByUserId, updateProfile } from "./profile.service";

const addFullName = <T extends { first_name: string; last_name: string }>(profile: T) => ({
  ...profile,
  full_name: `${profile.first_name} ${profile.last_name}`.trim(),
});

export const getProfileController = async (req: Request, res: Response) => {
  try {
    const profile = await getProfileByUserId(req.userId!);

    if (!profile) {
      res.status(404).json({ message: "Profile not found" });
      return;
    }

    res.status(200).json({ profile: addFullName(profile) });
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

    res.status(201).json({ profile: addFullName(profile) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateProfileController = async (req: Request, res: Response) => {
  try {
    const { first_name, last_name, avatar } = req.body;

    if (first_name !== undefined && (typeof first_name !== "string" || !first_name.trim())) {
      res.status(400).json({ message: "Invalid first name" });
      return;
    }

    if (last_name !== undefined && (typeof last_name !== "string" || !last_name.trim())) {
      res.status(400).json({ message: "Invalid last name" });
      return;
    }

    if (avatar !== undefined && avatar !== null && typeof avatar !== "string") {
      res.status(400).json({ message: "Invalid avatar" });
      return;
    }

    const currentProfile = await getProfileByUserId(req.userId!);

    if (!currentProfile) {
      res.status(404).json({ message: "Profile not found" });
      return;
    }

    const nextFirstName = first_name?.trim() ?? currentProfile.first_name;
    const nextLastName = last_name?.trim() ?? currentProfile.last_name;

    const profile = await updateProfile(req.userId!, {
      first_name: nextFirstName,
      last_name: nextLastName,
      ...(avatar !== undefined && { avatar }),
    });

    res.status(200).json({ profile: addFullName(profile) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
