import { Router } from "express";
import {
  createSkillCategoryController,
  createSkillController,
  deleteSkillCategoryController,
  deleteSkillController,
  getSkillCategoriesController,
  getSkillsController,
  updateSkillCategoryController,
  updateSkillController,
} from "./skills.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", getSkillsController);
router.get("/categories", getSkillCategoriesController);
router.post("/categories", createSkillCategoryController);
router.patch("/categories/:id", updateSkillCategoryController);
router.delete("/categories/:id", deleteSkillCategoryController);

router.post("/", createSkillController);
router.patch("/:id", updateSkillController);
router.delete("/:id", deleteSkillController);

export default router;
