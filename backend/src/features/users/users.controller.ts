import type { Request, Response } from "express";
import { z } from "zod";

import { createUser, deleteUser, getUserById, getUsers, updateUser } from "./users.service";

import { allowedSortFields } from "./users.service";
import type { SortField, SortOrder } from "./users.service.type";

const createUserSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(8),
  first_name: z.string().trim().min(1),
  last_name: z.string().trim().min(1),
  role: z.enum(["Employee", "Admin"]),
  department_id: z.string().nullable().optional(),
  position_id: z.string().nullable().optional(),
});

const updateUserSchema = z.object({
  email: z.string().trim().email().optional(),
  first_name: z.string().trim().min(1).optional(),
  last_name: z.string().trim().min(1).optional(),
  role: z.enum(["Employee", "Admin"]).optional(),
  department_id: z.string().nullable().optional(),
  position_id: z.string().nullable().optional(),
});

const isPrismaError = (error: unknown, code: string): boolean => {
  return typeof error === "object" && error !== null && "code" in error && error.code === code;
};

export const getUsersController = async (req: Request, res: Response) => {
  try {
    const { search, sortBy, order } = req.query;

    const isValidSearch = search === undefined || typeof search === "string";

    const isValidSortBy =
      sortBy === undefined ||
      (typeof sortBy === "string" && allowedSortFields.some((field) => field === sortBy));

    const isValidOrder = order === undefined || order === "asc" || order === "desc";

    if (!isValidSearch || !isValidSortBy || !isValidOrder) {
      res.status(400).json({ message: "Invalid query parameters" });
      return;
    }

    const users = await getUsers({
      search: typeof search === "string" ? search.trim() || undefined : undefined,
      sortBy: sortBy as SortField | undefined,
      order: order as SortOrder | undefined,
    });

    res.status(200).json({ users });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getUserByIdController = async (req: Request, res: Response) => {
  try {
    const userId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    const user = await getUserById(userId);

    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    res.status(200).json({ user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const createUserController = async (req: Request, res: Response) => {
  try {
    const validation = createUserSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        message: "Invalid user data",
        errors: validation.error.flatten().fieldErrors,
      });
      return;
    }

    const data = validation.data;

    if (Buffer.byteLength(data.password, "utf8") > 72) {
      res.status(400).json({
        message: "Password must not exceed 72 bytes",
      });
      return;
    }

    const user = await createUser(data);

    res.status(201).json({ user });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "Department not found" || error.message === "Position not found") {
        res.status(400).json({ message: error.message });
        return;
      }
    }

    if (isPrismaError(error, "P2002")) {
      res.status(409).json({ message: "Email already exists" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateUserController = async (req: Request, res: Response) => {
  try {
    const userId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    const validation = updateUserSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        message: "Invalid user data",
        errors: validation.error.flatten().fieldErrors,
      });
      return;
    }

    const data = validation.data;

    if (Object.keys(data).length === 0) {
      res.status(400).json({ message: "No user data provided" });
      return;
    }

    const user = await updateUser(userId, data);

    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    res.status(200).json({ user });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "User not found") {
        res.status(404).json({ message: error.message });
        return;
      }

      if (
        error.message === "Department not found" ||
        error.message === "Position not found" ||
        error.message === "First name and last name are required to create a profile"
      ) {
        res.status(400).json({ message: error.message });
        return;
      }

      if (error.message === "Cannot change role of the last admin") {
        res.status(409).json({ message: error.message });
        return;
      }
    }

    if (isPrismaError(error, "P2002")) {
      res.status(409).json({ message: "Email already exists" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteUserController = async (req: Request, res: Response) => {
  try {
    const userId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    if (!req.userId) {
      res.status(401).json({ message: "Authentication required" });
      return;
    }

    await deleteUser(userId, req.userId);

    res.status(204).send();
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "User not found") {
        res.status(404).json({ message: error.message });
        return;
      }

      if (error.message === "Cannot delete your own account") {
        res.status(403).json({ message: error.message });
        return;
      }

      if (error.message === "Cannot delete the last admin") {
        res.status(409).json({ message: error.message });
        return;
      }
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
