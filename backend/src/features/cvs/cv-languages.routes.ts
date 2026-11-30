import { Router } from "express";
import {
  addCvLanguageController,
  deleteCvLanguageController,
  updateCvLanguageController,
} from "./cv-languages.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.post("/:cvId/languages", addCvLanguageController);
router.patch("/:cvId/languages/:languageId", updateCvLanguageController);
router.delete("/:cvId/languages/:languageId", deleteCvLanguageController);

export default router;
