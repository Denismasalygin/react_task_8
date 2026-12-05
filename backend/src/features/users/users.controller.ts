import type { Request, Response } from "express";
import { Prisma } from "@prisma/client";
import { USER_ROLE } from "../../constants/user-roles";
import type { UpdateUserInput } from "./users.types";
import {
  createUser,
  deleteUser,
  getUserById,
  getUsers,
  updateUser,
} from "./users.service";

const getStringQuery = (value: unknown): string | undefined => {
  return typeof value === "string" ? value : undefined;
};

const getNumberQuery = (value: unknown): number | undefined => {
  if (typeof value !== "string" || !/^\d+$/.test(value)) {
    return undefined;
  }

  const number = Number(value);

  return Number.isSafeInteger(number) ? number : undefined;
};

export const getUsersController = async (req: Request, res: Response) => {
  try {
    const result = await getUsers({
      search: getStringQuery(req.query.search),
      sortBy: getStringQuery(req.query.sortBy),
      order: getStringQuery(req.query.order),
      page: getNumberQuery(req.query.page),
      limit: getNumberQuery(req.query.limit),
    });

    res.status(200).json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getUserByIdController = async (req: Request, res: Response) => {
  try {
    const userId = Array.isArray(req.params.id)
        ? req.params.id[0]
        : req.params.id;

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

const isNonEmptyString = (value: unknown): value is string => {
  return typeof value === "string" && value.trim().length > 0;
};

const isOptionalId = (
    value: unknown,
): value is string | null | undefined => {
  return (
      value === undefined ||
      value === null ||
      (typeof value === "string" && value.trim().length > 0)
  );
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


export const createUserController = async (
    req: Request,
    res: Response,
) => {
  const body = req.body as Record<string, unknown> | null;

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    res.status(400).json({ message: "Invalid request body" });
    return;
  }

  const {
    email,
    password,
    first_name,
    last_name,
    department_id,
    position_id,
  } = body;

  const role = body.role;

  if (
      !isNonEmptyString(email) ||
      !EMAIL_REGEX.test(email.trim()) ||
      !isNonEmptyString(password) ||
      password.length < 8 ||
      !isNonEmptyString(first_name) ||
      !isNonEmptyString(last_name) ||
      !isOptionalId(department_id) ||
      !isOptionalId(position_id) ||
      (role !== USER_ROLE.Admin && role !== USER_ROLE.Employee)
  ) {
    res.status(400).json({
      message: "Invalid user data",
    });
    return;
  }

  try {
    const user = await createUser({
      email: email.trim(),
      password,
      first_name: first_name.trim(),
      last_name: last_name.trim(),
      department_id:
          typeof department_id === "string"
              ? department_id.trim()
              : null,
      position_id:
          typeof position_id === "string"
              ? position_id.trim()
              : null,
      role,
    });

    res.status(201).json({ user });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2002") {
        res.status(409).json({
          message: "Email already exists",
        });
        return;
      }

      if (error.code === "P2025" || error.code === "P2003") {
        res.status(400).json({
          message: "Invalid department or position",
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


export const updateUserController = async (
    req: Request,
    res: Response,
) => {
  const body = req.body as Record<string, unknown> | null;

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    res.status(400).json({ message: "Invalid request body" });
    return;
  }

  const {
    email,
    password,
    first_name,
    last_name,
    department_id,
    position_id,
    role,
  } = body;

  const values = [
    email,
    password,
    first_name,
    last_name,
    department_id,
    position_id,
    role,
  ];

  if (values.every((value) => value === undefined)) {
    res.status(400).json({ message: "No fields to update" });
    return;
  }

  if (
      email !== undefined &&
      (!isNonEmptyString(email) || !EMAIL_REGEX.test(email.trim()))
  ) {
    res.status(400).json({ message: "Invalid email" });
    return;
  }

  if (
      password !== undefined &&
      (!isNonEmptyString(password) || password.length < 8)
  ) {
    res.status(400).json({ message: "Invalid password" });
    return;
  }

  if (
      first_name !== undefined &&
      !isNonEmptyString(first_name)
  ) {
    res.status(400).json({ message: "Invalid first name" });
    return;
  }

  if (
      last_name !== undefined &&
      !isNonEmptyString(last_name)
  ) {
    res.status(400).json({ message: "Invalid last name" });
    return;
  }

  if (
      !isOptionalId(department_id) ||
      !isOptionalId(position_id)
  ) {
    res.status(400).json({ message: "Invalid department or position" });
    return;
  }

  if (
      role !== undefined &&
      role !== USER_ROLE.Admin &&
      role !== USER_ROLE.Employee
  ) {
    res.status(400).json({ message: "Invalid role" });
    return;
  }

  try {
    const userId = Array.isArray(req.params.id)
        ? req.params.id[0]
        : req.params.id;

    const data: UpdateUserInput = {};

    if (typeof email === "string") {
      data.email = email.trim();
    }

    if (typeof password === "string") {
      data.password = password;
    }

    if (typeof first_name === "string") {
      data.first_name = first_name.trim();
    }

    if (typeof last_name === "string") {
      data.last_name = last_name.trim();
    }

    if (department_id !== undefined) {
      data.department_id =
          typeof department_id === "string"
              ? department_id.trim()
              : null;
    }

    if (position_id !== undefined) {
      data.position_id =
          typeof position_id === "string"
              ? position_id.trim()
              : null;
    }

    if (role !== undefined) {
      data.role = role as UpdateUserInput["role"];
    }

    const user = await updateUser(userId, data);

    res.status(200).json({ user });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "USER_NOT_FOUND") {
        res.status(404).json({ message: "User not found" });
        return;
      }

      if (error.message === "PROFILE_FIELDS_REQUIRED") {
        res.status(400).json({
          message: "First name and last name are required to create a profile",
        });
        return;
      }
    }

    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2002") {
        res.status(409).json({ message: "Email already exists" });
        return;
      }

      if (error.code === "P2025" || error.code === "P2003") {
        res.status(400).json({
          message: "Invalid department or position",
        });
        return;
      }
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};


export const deleteUserController = async (
    req: Request,
    res: Response,
) => {
  try {
    const userId = Array.isArray(req.params.id)
        ? req.params.id[0]
        : req.params.id;

    if (userId === req.userId) {
      res.status(400).json({
        message: "You cannot delete your own account",
      });
      return;
    }

    await deleteUser(userId);

    res.status(204).send();
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "USER_NOT_FOUND") {
        res.status(404).json({
          message: "User not found",
        });
        return;
      }

      if (error.message === "LAST_ADMIN_CANNOT_BE_DELETED") {
        res.status(400).json({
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
