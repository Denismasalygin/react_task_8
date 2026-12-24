
import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";

import authRoutes from "./features/auth/auth.routes";
import usersRoutes from "./features/users/users.routes";
import profileApiRoutes from "./features/profile/profile-api.routes";
import referenceRoutes from "./routes/reference.routes";
import projectsRoutes from "./features/projects/projects.routes";
import cvsRoutes from "./features/cvs/cvs.routes";
import { authMiddleware } from "./middlewares/auth.middleware";
import { prisma } from "./lib/prisma";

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

app.get("/api/auth/me", authMiddleware, async (req, res) => {
  try {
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
              full_name: [user.profile.first_name, user.profile.last_name]
                .filter(Boolean)
                .join(" "),
            }
          : null,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/profile", profileApiRoutes);
app.use("/api/reference", referenceRoutes);
app.use("/api/projects", projectsRoutes);
app.use("/api/cvs", cvsRoutes);

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Backend is running on http://localhost:${PORT}`);
});
