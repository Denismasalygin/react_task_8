import { Router } from "express";
import {
  addCvLanguageController,
  deleteCvLanguageController,
  updateCvLanguageController,
} from "./cv-languages.controller";

const router = Router();

router.post("/:cvId/languages", addCvLanguageController);
router.patch("/:cvId/languages/:languageId", updateCvLanguageController);
router.delete("/:cvId/languages/:languageId", deleteCvLanguageController);

export default router;
