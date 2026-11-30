import { Router } from "express";
import {
  createProjectController,
  deleteProjectController,
  getProjectByIdController,
  getProjectsController,
  updateProjectController,
} from "./projects.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", getProjectsController);
router.get("/:projectId", getProjectByIdController);
router.post("/", createProjectController);
router.patch("/:projectId", updateProjectController);
router.delete("/:projectId", deleteProjectController);

export default router;
