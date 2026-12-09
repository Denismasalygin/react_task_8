import { Router } from "express";
import {
  addCvProjectController,
  deleteCvProjectController,
  updateCvProjectController,
} from "./cv-projects.controller";

const router = Router();

router.post("/:cvId/projects", addCvProjectController);
router.patch("/:cvId/projects/:cvProjectId", updateCvProjectController);
router.delete("/:cvId/projects/:cvProjectId", deleteCvProjectController);

export default router;
