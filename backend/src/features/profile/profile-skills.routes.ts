import { Router } from "express";
import {
  addProfileSkillController,
  deleteProfileSkillController,
  updateProfileSkillController,
} from "./profile-skills.controller";

const router = Router();

router.post("/", addProfileSkillController);
router.patch("/:skillId", updateProfileSkillController);
router.delete("/:skillId", deleteProfileSkillController);

export default router;
