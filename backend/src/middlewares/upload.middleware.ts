import multer from "multer";
import path from "path";
import fs from "fs";
import type { NextFunction, Request, Response } from "express";

const avatarsDirectory = path.resolve(process.cwd(), "uploads", "avatars");

if (!fs.existsSync(avatarsDirectory)) {
  fs.mkdirSync(avatarsDirectory, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, callback) => {
    callback(null, avatarsDirectory);
  },

  filename: (_req, file, callback) => {
    const extension = path.extname(file.originalname).toLowerCase();
    const filename = `${Date.now()}-${Math.round(Math.random() * 1e9)}${extension}`;

    callback(null, filename);
  },
});

const fileFilter: multer.Options["fileFilter"] = (_req, file, callback) => {
  const allowedTypes = ["image/png", "image/jpeg"];

  if (!allowedTypes.includes(file.mimetype)) {
    callback(new Error("Only PNG and JPEG images are allowed"));
    return;
  }

  callback(null, true);
};

export const uploadAvatar = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 500 * 1024,
    files: 1,
  },
});

export const handleAvatarUploadError = (
  error: unknown,
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (error instanceof multer.MulterError) {
    if (error.code === "LIMIT_FILE_SIZE") {
      res.status(400).json({
        message: "Avatar must not exceed 500 KB",
      });
      return;
    }

    res.status(400).json({
      message: "Invalid avatar upload",
    });
    return;
  }

  if (error instanceof Error && error.message === "Only PNG and JPEG images are allowed") {
    res.status(400).json({
      message: error.message,
    });
    return;
  }

  next(error);
};
