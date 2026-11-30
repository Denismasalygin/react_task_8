import { Router } from "express";
import {
  createSkillController,
  deleteSkillController,
  getSkillCategoriesController,
  getSkillsController,
  updateSkillController,
} from "./skills.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", getSkillsController);
router.get("/categories", getSkillCategoriesController);
router.post("/", createSkillController);
router.patch("/:id", updateSkillController);
router.delete("/:id", deleteSkillController);

export default router;
