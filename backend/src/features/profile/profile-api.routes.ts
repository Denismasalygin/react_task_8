import { Router } from "express";

import profileRoutes from "./profile.routes";
import profileSkillsRoutes from "./profile-skills.routes";
import profileLanguagesRoutes from "./profile-languages.routes";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.use("/", profileRoutes);
router.use("/skills", profileSkillsRoutes);
router.use("/languages", profileLanguagesRoutes);

export default router;
