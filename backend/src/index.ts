import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import authRoutes from "./features/auth/auth.routes";
import usersRoutes from "./features/users/users.routes";
import profileApiRoutes from "./features/profile/profile-api.routes";
import referenceRoutes from "./routes/reference.routes";
import projectsRoutes from "./features/projects/projects.routes";
import cvsApiRoutes from "./features/cvs/cvs-api.routes";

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

app.use("/api/auth", authRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/profile", profileApiRoutes);
app.use("/api/reference", referenceRoutes);
app.use("/api/projects", projectsRoutes);
app.use("/api/cvs", cvsApiRoutes);

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Backend is running on http://localhost:${PORT}`);
});
