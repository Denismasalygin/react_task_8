import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";

import authRoutes from "./features/auth/auth.routes";
import usersRoutes from "./features/users/users.routes";
import { authMiddleware } from "./middlewares/auth.middleware";
import { prisma } from "./lib/prisma";
import departmentsRoutes from "./features/departments/departments.routes";
import positionsRoutes from "./features/positions/positions.routes";
import profileRoutes from "./features/profile/profile.routes";
import skillsRoutes from "./features/skills/skills.routes";
import languagesRoutes from "./features/languages/languages.routes";
import profileSkillsRoutes from "./features/profile/profile-skills.routes";
import profileLanguagesRoutes from "./features/profile/profile-languages.routes";
import cvsRoutes from "./features/cvs/cvs.routes";
import cvSkillsRoutes from "./features/cvs/cv-skills.routes";
import cvLanguagesRoutes from "./features/cvs/cv-languages.routes";
import cvProjectsRoutes from "./features/cvs/cv-projects.routes";
import projectsRoutes from "./features/projects/projects.routes";
import cvPreviewRoutes from "./features/cvs/cv-preview.routes";
import cvPdfRoutes from "./features/cvs/cv-pdf.routes";

const app = express();
const PORT = 3001;

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());

app.use("/uploads", express.static(path.resolve(process.cwd(), "uploads")));

app.use("/api/cvs", cvPdfRoutes);
app.use("/api/cvs", cvPreviewRoutes);
app.use("/api/projects", projectsRoutes);
app.use("/api/cvs", cvProjectsRoutes);
app.use("/api/cvs", cvLanguagesRoutes);
app.use("/api/cvs", cvSkillsRoutes);
app.use("/api/cvs", cvsRoutes);
app.use("/api/profile/languages", profileLanguagesRoutes);
app.use("/api/profile/skills", profileSkillsRoutes);
app.use("/api/languages", languagesRoutes);
app.use("/api/skills", skillsRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/positions", positionsRoutes);
app.use("/api/departments", departmentsRoutes);
app.use("/api/users", usersRoutes);

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/auth/me", authMiddleware, async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.userId },
    select: {
      id: true,
      email: true,
      role: true,
      created_at: true,
      department: {
        select: {
          id: true,
          name: true,
        },
      },
      position: {
        select: {
          id: true,
          name: true,
        },
      },
      profile: {
        select: {
          first_name: true,
          last_name: true,
          avatar: true,
        },
      },
    },
  });

  if (!user) {
    res.status(404).json({ message: "User not found" });
    return;
  }

  res.json({
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
      createdAt: user.created_at,
      department: user.department,
      position: user.position,
      profile: user.profile
        ? {
            ...user.profile,
            full_name: [user.profile.first_name, user.profile.last_name].filter(Boolean).join(" "),
          }
        : null,
    },
  });
});

app.use("/api/auth", authRoutes);

app.listen(PORT, () => {
  console.log(`Backend is running on http://localhost:${PORT}`);
});
