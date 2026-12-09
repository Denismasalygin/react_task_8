import { Router } from "express";

import authRoutes from "../features/auth/auth.routes";
import usersRoutes from "../features/users/users.routes";
import profileApiRoutes from "../features/profile/profile-api.routes";
import referenceRoutes from "./reference.routes";
import projectsRoutes from "../features/projects/projects.routes";
import cvsApiRoutes from "../features/cvs/cvs-api.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/users", usersRoutes);
router.use("/profile", profileApiRoutes);
router.use("/reference", referenceRoutes);
router.use("/projects", projectsRoutes);
router.use("/cvs", cvsApiRoutes);

router.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

export default router;
