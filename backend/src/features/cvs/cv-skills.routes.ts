import { Router } from "express";
import {
  addCvSkillController,
  deleteCvSkillController,
  updateCvSkillController,
} from "./cv-skills.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.post("/:cvId/skills", addCvSkillController);
router.patch("/:cvId/skills/:skillId", updateCvSkillController);
router.delete("/:cvId/skills/:skillId", deleteCvSkillController);

export default router;
