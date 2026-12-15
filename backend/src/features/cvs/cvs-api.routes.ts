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

router.use("/skills", cvSkillsRoutes);
router.use("/pdf", cvPdfRoutes);
router.use("/preview", cvPreviewRoutes);
router.use("/projects", cvProjectsRoutes);
router.use("/languages", cvLanguagesRoutes);
router.use(cvsRoutes);

export default router;
