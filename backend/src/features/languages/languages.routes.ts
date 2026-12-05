import { Router } from "express";
import {
  createLanguageController,
  deleteLanguageController,
  getLanguagesController,
  updateLanguageController,
} from "./languages.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", getLanguagesController);
router.post("/", createLanguageController);
router.patch("/:id", updateLanguageController);
router.delete("/:id", deleteLanguageController);

export default router;
