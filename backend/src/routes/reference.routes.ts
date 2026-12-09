import { Router } from "express";

import skillsRoutes from "../features/skills/skills.routes";
import languagesRoutes from "../features/languages/languages.routes";
import departmentsRoutes from "../features/departments/departments.routes";
import positionsRoutes from "../features/positions/positions.routes";

const router = Router();

router.use("/skills", skillsRoutes);
router.use("/languages", languagesRoutes);
router.use("/departments", departmentsRoutes);
router.use("/positions", positionsRoutes);

export default router;
