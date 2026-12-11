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

app.use("/auth", authRoutes);
app.use("/users", usersRoutes);
app.use("/profile", profileApiRoutes);
app.use("/reference", referenceRoutes);
app.use("/projects", projectsRoutes);
app.use("/cvs", cvsApiRoutes);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Backend is running on http://localhost:${PORT}`);
});
