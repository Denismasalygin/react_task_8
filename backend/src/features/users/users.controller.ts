import type { Request, Response } from "express";

import { getUserById, getUsers } from "./users.service";
import { allowedSortFields, type SortField, type SortOrder } from "./users.service";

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
