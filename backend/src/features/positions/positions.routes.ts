import { Router } from "express";
import {
  createPositionController,
  deletePositionController,
  getPositionsController,
  updatePositionController,
} from "./positions.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", getPositionsController);
router.post("/", createPositionController);
router.patch("/:id", updatePositionController);
router.delete("/:id", deletePositionController);

export default router;
