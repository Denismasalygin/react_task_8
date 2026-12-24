import type { Request, Response, NextFunction } from "express";
import { prisma } from "../../lib/prisma";
import { adminMiddleware } from "../../middlewares/admin.middleware";

export async function cvEditMiddleware(req: Request, res: Response, next: NextFunction) {
  const cvId = Array.isArray(req.params.cvId) ? req.params.cvId[0] : req.params.cvId;
  const cv = await prisma.cv.findUnique({ where: { id: cvId }, select: { user_id: true } });

  if (!cv) {
    res.status(404).json({ message: "CV not found" });
    return;
  }

  res.locals.cvOwnerId = cv.user_id;
  if (cv.user_id === req.userId) {
    next();
    return;
  }

  await adminMiddleware(req, res, next);
}
