import type { Request, Response, NextFunction } from "express";

export const profileTargetMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const targetUserId = Array.isArray(req.params.userId) ? req.params.userId[0] : req.params.userId;

  if (!targetUserId) {
    res.status(400).json({ message: "User ID is required" });
    return;
  }

  if (req.userRole !== "Admin" && req.userId !== targetUserId) {
    res.status(403).json({ message: "You cannot edit this profile" });
    return;
  }

  req.userId = targetUserId;

  next();
};
