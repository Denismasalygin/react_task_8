import { Router } from "express";
import { cvEditMiddleware } from "./cv-edit.middleware";

import {
  getCvsController,
  getCvByIdController,
  createCvController,
  updateCvController,
  deleteCvController,
} from "./cvs.controller";

const router = Router();

router.get("/", getCvsController);
router.get("/:cvId", getCvByIdController);
router.post("/", createCvController);
router.patch("/:cvId", cvEditMiddleware, updateCvController);
router.delete("/:cvId", cvEditMiddleware, deleteCvController);

export default router;
