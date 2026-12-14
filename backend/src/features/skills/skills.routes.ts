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
import { adminMiddleware } from "../../middlewares/admin.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", getSkillsController);
router.get("/categories", getSkillCategoriesController);

router.post("/categories", adminMiddleware, createSkillCategoryController);
router.patch("/categories/:id", adminMiddleware, updateSkillCategoryController);
router.delete("/categories/:id", adminMiddleware, deleteSkillCategoryController);

router.post("/", adminMiddleware, createSkillController);
router.patch("/:id", adminMiddleware, updateSkillController);
router.delete("/:id", adminMiddleware, deleteSkillController);

export default router;
