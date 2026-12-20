import { Router } from "express";

import {
  createProfileController,
  getProfileController,
  updateProfileController,
} from "./profile.controller";

import { handleAvatarUploadError, uploadAvatar } from "../../middlewares/upload.middleware";

const router = Router();

router.get("/", getProfileController);
router.post("/", createProfileController);
router.patch("/", uploadAvatar.single("avatar"), handleAvatarUploadError, updateProfileController);

export default router;
