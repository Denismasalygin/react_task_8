import { Router } from "express";
import {
  addProfileLanguageController,
  deleteProfileLanguageController,
  updateProfileLanguageController,
} from "./profile-languages.controller";

const router = Router();

router.post("/", addProfileLanguageController);
router.patch("/:languageId", updateProfileLanguageController);
router.delete("/:languageId", deleteProfileLanguageController);

export default router;
