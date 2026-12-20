import type { Request, Response } from "express";
import { Prisma } from "@prisma/client";
import { z } from "zod";

import { USER_ROLE } from "../../constants/user-roles";
import {
  allowedSortFields,
  createUser,
  deleteUser,
  getUserById,
  getUsers,
  updateUser,
} from "./users.service";
import type { SortField, UpdateUserInput } from "./users.types";

const MAX_PASSWORD_BYTES = 72;

const isPasswordValid = (password: string) => {
  return Buffer.byteLength(password, "utf8") <= MAX_PASSWORD_BYTES;
};

const passwordSchema = z.string().min(8).refine(isPasswordValid, {
  message: "Password must not exceed 72 bytes",
});

const roleSchema = z.enum([USER_ROLE.Employee, USER_ROLE.Admin]);

const createUserSchema = z.object({
  email: z.string().trim().email(),
  password: passwordSchema,
  first_name: z.string().trim().min(1),
  last_name: z.string().trim().min(1),
  role: roleSchema,
  department_id: z.string().trim().min(1).nullable().optional(),
  position_id: z.string().trim().min(1).nullable().optional(),
});

const updateUserSchema = z
  .object({
    email: z.string().trim().email().optional(),
    password: passwordSchema.optional(),
    first_name: z.string().trim().min(1).optional(),
    last_name: z.string().trim().min(1).optional(),
    role: roleSchema.optional(),
    department_id: z.string().trim().min(1).nullable().optional(),
    position_id: z.string().trim().min(1).nullable().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "No user data provided",
  });

const usersQuerySchema = z.object({
  search: z.string().optional(),
  sortBy: z.string().optional(),
  order: z.enum(["asc", "desc"]).optional(),
  page: z
    .string()
    .regex(/^\d+$/)
    .transform(Number)
    .refine((value) => Number.isSafeInteger(value) && value > 0)
    .optional(),
  limit: z
    .string()
    .regex(/^\d+$/)
    .transform(Number)
    .refine((value) => Number.isSafeInteger(value) && value > 0)
    .optional(),
});

const getUserId = (req: Request) => {
  return Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
};

const isPrismaError = (error: unknown, code: string): boolean => {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === code;
};

export const getUsersController = async (req: Request, res: Response) => {
  const validation = usersQuerySchema.safeParse(req.query);

  if (!validation.success) {
    res.status(400).json({
      message: "Invalid query parameters",
      errors: validation.error.flatten().fieldErrors,
    });
    return;
  }

  const { search, sortBy, order, page, limit } = validation.data;

  if (sortBy !== undefined && !allowedSortFields.includes(sortBy as SortField)) {
    res.status(400).json({
      message: "Invalid sort field",
    });
    return;
  }

  try {
    const result = await getUsers({
      search,
      sortBy: sortBy as SortField | undefined,
      order,
      page,
      limit,
    });

    res.status(200).json(result);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const getUserByIdController = async (req: Request, res: Response) => {
  try {
    const user = await getUserById(getUserId(req));

    if (!user) {
      res.status(404).json({
        message: "User not found",
      });
      return;
    }

    res.status(200).json({ user });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const createUserController = async (req: Request, res: Response) => {
  const validation = createUserSchema.safeParse(req.body);

  if (!validation.success) {
    res.status(400).json({
      message: "Invalid user data",
      errors: validation.error.flatten().fieldErrors,
    });
    return;
  }

  try {
    const user = await createUser({
      ...validation.data,
      department_id: validation.data.department_id ?? null,
      position_id: validation.data.position_id ?? null,
    });

    res.status(201).json({ user });
  } catch (error) {
    if (isPrismaError(error, "P2002")) {
      res.status(409).json({
        message: "Email already exists",
      });
      return;
    }

    if (isPrismaError(error, "P2025") || isPrismaError(error, "P2003")) {
      res.status(400).json({
        message: "Invalid department or position",
      });
      return;
    }

    console.error(error);

    res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const updateUserController = async (req: Request, res: Response) => {
  const validation = updateUserSchema.safeParse(req.body);

  if (!validation.success) {
    res.status(400).json({
      message: "Invalid user data",
      errors: validation.error.flatten().fieldErrors,
    });
    return;
  }

  try {
    const data: UpdateUserInput = validation.data;
    const user = await updateUser(getUserId(req), data);

    res.status(200).json({ user });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "USER_NOT_FOUND") {
        res.status(404).json({
          message: "User not found",
        });
        return;
      }

      if (error.message === "PROFILE_FIELDS_REQUIRED") {
        res.status(400).json({
          message: "First name and last name are required to create a profile",
        });
        return;
      }

      if (error.message === "LAST_ADMIN_CANNOT_BE_DEMOTED") {
        res.status(409).json({
          message: "Cannot change role of the last administrator",
        });
        return;
      }
    }

    if (isPrismaError(error, "P2002")) {
      res.status(409).json({
        message: "Email already exists",
      });
      return;
    }

    if (isPrismaError(error, "P2025") || isPrismaError(error, "P2003")) {
      res.status(400).json({
        message: "Invalid department or position",
      });
      return;
    }

    console.error(error);

    res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const deleteUserController = async (req: Request, res: Response) => {
  if (!req.userId) {
    res.status(401).json({
      message: "Authentication required",
    });
    return;
  }

  try {
    await deleteUser(getUserId(req), req.userId);

    res.status(204).send();
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "USER_NOT_FOUND") {
        res.status(404).json({
          message: "User not found",
        });
        return;
      }

      if (error.message === "CANNOT_DELETE_SELF") {
        res.status(403).json({
          message: "You cannot delete your own account",
        });
        return;
      }

      if (error.message === "LAST_ADMIN_CANNOT_BE_DELETED") {
        res.status(409).json({
          message: "Cannot delete the last administrator",
        });
        return;
      }
    }

    console.error(error);

    res.status(500).json({
      message: "Internal server error",
    });
  }
};
