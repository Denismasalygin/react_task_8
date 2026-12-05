import { Router } from "express";
import {
  createProfileController,
  getProfileController,
  updateProfileController,
} from "./profile.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", getProfileController);
router.post("/", createProfileController);
router.patch("/", updateProfileController);

export default router;
