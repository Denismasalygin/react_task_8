import { Router } from "express";
import {
  createProfileController,
  getProfileController,
  updateProfileController,
} from "./profile.controller";

const router = Router();

router.get("/", getProfileController);
router.post("/", createProfileController);
router.patch("/", updateProfileController);

export default router;
