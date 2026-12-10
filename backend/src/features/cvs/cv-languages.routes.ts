import { Router } from "express";
import {
  addCvLanguageController,
  deleteCvLanguageController,
  updateCvLanguageController,
} from "./cv-languages.controller";

const router = Router();

router.post("/:cvId", addCvLanguageController);
router.patch("/:cvId/:languageId", updateCvLanguageController);
router.delete("/:cvId/:languageId", deleteCvLanguageController);

export default router;
