import { Router } from "express";
import {
  createPositionController,
  deletePositionController,
  getPositionsController,
  updatePositionController,
} from "./positions.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { adminMiddleware } from "../../middlewares/admin.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", getPositionsController);

router.post("/", adminMiddleware, createPositionController);
router.patch("/:id", adminMiddleware, updatePositionController);
router.delete("/:id", adminMiddleware, deletePositionController);

export default router;
