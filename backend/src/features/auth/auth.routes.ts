import { Router } from "express";
import {
  loginController,
  signupController,
  logoutController,
  refreshController,
  forgotPasswordController,
  resetPasswordController,
  meController,
} from "./auth.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();

router.get("/me", authMiddleware, meController);
router.post("/signup", signupController);
router.post("/login", loginController);
router.post("/refresh", refreshController);
router.post("/logout", logoutController);
router.post("/forgot-password", forgotPasswordController);
router.post("/reset-password", resetPasswordController);

export default router;
