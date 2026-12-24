import { Router } from "express";
import { cvEditMiddleware } from "./cv-edit.middleware";
import {
  addCvLanguageController,
  deleteCvLanguageController,
  updateCvLanguageController,
} from "./cv-languages.controller";

const router = Router();

router.post("/:cvId", cvEditMiddleware, addCvLanguageController);
router.patch("/:cvId/:languageId", cvEditMiddleware, updateCvLanguageController);
router.delete("/:cvId/:languageId", cvEditMiddleware, deleteCvLanguageController);

export default router;
