import { Router } from "express";

import {
  addCvSkillController,
  deleteCvSkillController,
  updateCvSkillController,
} from "./cv-skills.controller";

const router = Router();

router.post("/:cvId", addCvSkillController);
router.patch("/:cvId/:skillId", updateCvSkillController);
router.delete("/:cvId/:skillId", deleteCvSkillController);

export default router;
