import { Router } from "express";
import {
  createCvController,
  deleteCvController,
  getCvByIdController,
  getCvsController,
  updateCvController,
} from "./cvs.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", getCvsController);
router.get("/:cvId", getCvByIdController);
router.post("/", createCvController);
router.patch("/:cvId", updateCvController);
router.delete("/:cvId", deleteCvController);

export default router;
