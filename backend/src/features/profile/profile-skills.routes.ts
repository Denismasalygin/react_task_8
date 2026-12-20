import { Router } from "express";
import { profileTargetMiddleware } from "./profile-target.middleware";
import {
  addProfileSkillController,
  deleteProfileSkillController,
  updateProfileSkillController,
} from "./profile-skills.controller";

const router = Router();

router.use(profileTargetMiddleware);

router.post("/", addProfileSkillController);
router.patch("/:skillId", updateProfileSkillController);
router.delete("/:skillId", deleteProfileSkillController);

export default router;
