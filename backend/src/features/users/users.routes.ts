
import { Router } from "express";

import {
    createUserController, deleteUserController,
    getUserByIdController,
    getUsersController, updateUserController,
} from "./users.controller";

import { authMiddleware } from "../../middlewares/auth.middleware";
import { adminMiddleware } from "../../middlewares/admin.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", getUsersController);
router.get("/:id", getUserByIdController);

router.post("/", adminMiddleware, createUserController);
router.patch("/:id", adminMiddleware, updateUserController);
router.delete("/:id", adminMiddleware, deleteUserController);

export default router;
