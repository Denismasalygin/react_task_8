import { Router } from "express";
import {
  addProfileSkillController,
  deleteProfileSkillController,
  updateProfileSkillController,
} from "./profile-skills.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.post("/", addProfileSkillController);
router.patch("/:skillId", updateProfileSkillController);
router.delete("/:skillId", deleteProfileSkillController);

export default router;
