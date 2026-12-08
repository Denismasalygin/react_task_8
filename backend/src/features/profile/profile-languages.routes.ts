import { Router } from "express";
import {
  addProfileLanguageController,
  deleteProfileLanguageController,
  updateProfileLanguageController,
} from "./profile-languages.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.post("/", addProfileLanguageController);
router.patch("/:languageId", updateProfileLanguageController);
router.delete("/:languageId", deleteProfileLanguageController);

export default router;
