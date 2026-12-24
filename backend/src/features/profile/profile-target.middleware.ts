import type { Request, Response, NextFunction } from "express";
import { adminMiddleware } from "../../middlewares/admin.middleware";

export const profileTargetMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const targetUserId = req.query.userId ?? req.body?.userId ?? req.userId;

  if (typeof targetUserId !== "string" || !targetUserId.trim()) {
    res.status(400).json({ message: "Invalid user ID" });
    return;
  }

  res.locals.profileUserId = targetUserId;

  if (targetUserId === req.userId) {
    next();
    return;
  }

  return adminMiddleware(req, res, next);
};
