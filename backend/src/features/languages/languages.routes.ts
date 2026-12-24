import { Router } from "express";
import {
  createLanguageController,
  deleteLanguageController,
  getLanguagesController,
  updateLanguageController,
} from "./languages.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { adminMiddleware } from "../../middlewares/admin.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", getLanguagesController);
router.post("/", adminMiddleware, createLanguageController);
router.patch("/:id", adminMiddleware, updateLanguageController);
router.delete("/:id", adminMiddleware, deleteLanguageController);

export default router;
