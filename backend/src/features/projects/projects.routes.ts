import { Router } from "express";
import {
  createProjectController,
  deleteProjectController,
  getProjectByIdController,
  getProjectsController,
  updateProjectController,
} from "./projects.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { adminMiddleware } from "../../middlewares/admin.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", getProjectsController);
router.get("/:projectId", getProjectByIdController);

router.post("/", adminMiddleware, createProjectController);
router.patch("/:projectId", adminMiddleware, updateProjectController);
router.delete("/:projectId", adminMiddleware, deleteProjectController);

export default router;
