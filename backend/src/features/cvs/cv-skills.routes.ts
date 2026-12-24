import { Router } from "express";
import { cvEditMiddleware } from "./cv-edit.middleware";

import {
  addCvSkillController,
  deleteCvSkillController,
  updateCvSkillController,
} from "./cv-skills.controller";

const router = Router();

router.post("/:cvId", cvEditMiddleware, addCvSkillController);
router.patch("/:cvId/:skillId", cvEditMiddleware, updateCvSkillController);
router.delete("/:cvId/:skillId", cvEditMiddleware, deleteCvSkillController);

export default router;
