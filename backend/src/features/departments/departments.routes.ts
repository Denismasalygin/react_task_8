import { Router } from "express";
import {
  createDepartmentController,
  deleteDepartmentController,
  getDepartmentsController,
  updateDepartmentController,
} from "./departments.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { adminMiddleware } from "../../middlewares/admin.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", getDepartmentsController);

router.post("/", adminMiddleware, createDepartmentController);
router.patch("/:id", adminMiddleware, updateDepartmentController);
router.delete("/:id", adminMiddleware, deleteDepartmentController);

export default router;
