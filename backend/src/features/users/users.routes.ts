import { Router } from "express";
import { getUserByIdController, getUsersController } from "./users.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", getUsersController);
router.get("/:id", getUserByIdController);

export default router;
