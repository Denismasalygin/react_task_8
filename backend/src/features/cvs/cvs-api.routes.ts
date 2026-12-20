import { Router } from "express";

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
router.patch("/:cvId", updateCvController);
router.delete("/:cvId", deleteCvController);

export default router;
