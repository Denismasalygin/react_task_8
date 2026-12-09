import { Router } from "express";

import cvPdfRoutes from "./cv-pdf.routes";
import cvPreviewRoutes from "./cv-preview.routes";
import cvProjectsRoutes from "./cv-projects.routes";
import cvLanguagesRoutes from "./cv-languages.routes";
import cvSkillsRoutes from "./cv-skills.routes";
import cvsRoutes from "./cvs.routes";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.use("/", cvPdfRoutes);
router.use("/", cvPreviewRoutes);
router.use("/", cvProjectsRoutes);
router.use("/", cvLanguagesRoutes);
router.use("/", cvSkillsRoutes);
router.use("/", cvsRoutes);

export default router;
