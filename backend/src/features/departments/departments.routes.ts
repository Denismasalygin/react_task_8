import { Router } from "express";
import {
  createDepartmentController,
  deleteDepartmentController,
  getDepartmentsController,
  updateDepartmentController,
} from "./departments.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", getDepartmentsController);
router.post("/", createDepartmentController);
router.patch("/:id", updateDepartmentController);
router.delete("/:id", deleteDepartmentController);

export default router;
