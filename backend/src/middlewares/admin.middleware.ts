
import type { Request, Response, NextFunction } from "express";

import { prisma } from "../lib/prisma";
import { USER_ROLE } from "../constants/user-roles";

export const adminMiddleware = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const userId = req.userId;

    if (!userId) {
        res.status(401).json({ message: "Unauthorized" });
        return;
    }

    try {
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { role: true },
        });

        if (!user) {
            res.status(401).json({ message: "User not found" });
            return;
        }

        if (user.role !== USER_ROLE.Admin) {
            res.status(403).json({ message: "Admin access required" });
            return;
        }

        next();
    } catch (error) {
        console.error("Admin middleware error:", error);

        res.status(500).json({
            message: "Internal server error",
        });
    }
};
