import { Router } from "express";
import {
  addCvProjectController,
  deleteCvProjectController,
  updateCvProjectController,
} from "./cv-projects.controller";

const router = Router();

router.post("/:cvId", addCvProjectController);
router.patch("/:cvId/:cvProjectId", updateCvProjectController);
router.delete("/:cvId/:cvProjectId", deleteCvProjectController);

export default router;
