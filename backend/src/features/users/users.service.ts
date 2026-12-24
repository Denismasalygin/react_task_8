import type { Prisma } from "@prisma/client";
import bcrypt from "bcryptjs";

import { prisma } from "../../lib/prisma";
import { USER_ROLE } from "../../constants/user-roles";
import type { CreateUserInput, GetUsersParams, SortField, UpdateUserInput } from "./users.types";

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 100;

export const allowedSortFields: SortField[] = [
  "full_name",
  "first_name",
  "last_name",
  "email",
  "department",
  "position",
  "role",
  "created_at",
];

const isSortField = (value: string): value is SortField => {
  return allowedSortFields.includes(value as SortField);
};

const getOrderBy = (
  sortField: SortField,
  sortOrder: "asc" | "desc",
): Prisma.UserOrderByWithRelationInput => {
  switch (sortField) {
    case "full_name":
    case "first_name":
      return { profile: { first_name: sortOrder } };

    case "last_name":
      return { profile: { last_name: sortOrder } };

    case "department":
      return { department: { name: sortOrder } };

    case "position":
      return { position: { name: sortOrder } };

    case "email":
      return { email: sortOrder };

    case "role":
      return { role: sortOrder };

    case "created_at":
      return { created_at: sortOrder };
  }
};

export const getUsers = async ({ search, sortBy, order, page, limit }: GetUsersParams) => {
  const sortField = sortBy && isSortField(sortBy) ? sortBy : "created_at";
  const sortOrder = order === "asc" ? "asc" : "desc";

  const currentPage =
    Number.isSafeInteger(page) && page! > 0 ? Math.min(page!, 1_000_000) : DEFAULT_PAGE;

  const pageSize =
    Number.isSafeInteger(limit) && limit! > 0 ? Math.min(limit!, MAX_LIMIT) : DEFAULT_LIMIT;

  const normalizedSearch = search?.trim().slice(0, 100);
  const nameParts = normalizedSearch?.split(/\s+/) ?? [];

  const where: Prisma.UserWhereInput = normalizedSearch
    ? {
        OR: [
          {
            email: {
              contains: normalizedSearch,
            },
          },
          {
            profile: {
              is: {
                AND: nameParts.map((part) => ({
                  OR: [{ first_name: { contains: part } }, { last_name: { contains: part } }],
                })),
              },
            },
          },
        ],
      }
    : {};

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where,
      orderBy: [getOrderBy(sortField, sortOrder), { id: "asc" }],
      skip: (currentPage - 1) * pageSize,
      take: pageSize,
      select: {
        id: true,
        email: true,
        role: true,
        created_at: true,
        department: {
          select: {
            id: true,
            name: true,
          },
        },
        position: {
          select: {
            id: true,
            name: true,
          },
        },
        profile: {
          select: {
            first_name: true,
            last_name: true,
            avatar: true,
          },
        },
      },
    }),
    prisma.user.count({ where }),
  ]);

  return {
    users,
    pagination: {
      page: currentPage,
      limit: pageSize,
      total,
      totalPages: Math.ceil(total / pageSize),
    },
  };
};

export const getUserById = async (id: string) => {
  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      email: true,
      role: true,
      created_at: true,
      department: {
        select: {
          id: true,
          name: true,
        },
      },
      position: {
        select: {
          id: true,
          name: true,
        },
      },
      profile: {
        include: {
          skills: true,
          languages: true,
        },
      },
      cvs: {
        select: {
          id: true,
          name: true,
          created_at: true,
        },
      },
    },
  });

  if (!user) {
    return null;
  }

  return {
    ...user,
    profile: user.profile
      ? {
          ...user.profile,
          full_name: `${user.profile.first_name} ${user.profile.last_name}`.trim(),
        }
      : null,
  };
};

export const createUser = async (data: CreateUserInput) => {
  const normalizedEmail = data.email.trim().toLowerCase();
  const passwordHash = await bcrypt.hash(data.password, 12);

  return prisma.user.create({
    data: {
      email: normalizedEmail,
      password_hash: passwordHash,
      role: data.role,

      department: data.department_id
        ? {
            connect: { id: data.department_id },
          }
        : undefined,

      position: data.position_id
        ? {
            connect: { id: data.position_id },
          }
        : undefined,

      profile: {
        create: {
          first_name: data.first_name.trim(),
          last_name: data.last_name.trim(),
        },
      },
    },
    select: {
      id: true,
      email: true,
      role: true,
      created_at: true,
      department: {
        select: {
          id: true,
          name: true,
        },
      },
      position: {
        select: {
          id: true,
          name: true,
        },
      },
      profile: {
        select: {
          id: true,
          first_name: true,
          last_name: true,
          avatar: true,
        },
      },
    },
  });
};

export const updateUser = async (id: string, data: UpdateUserInput) => {
  const passwordHash = data.password ? await bcrypt.hash(data.password, 12) : undefined;

  return prisma.$transaction(async (tx) => {
    const existingUser = await tx.user.findUnique({
      where: { id },
      select: {
        id: true,
        role: true,
        profile: {
          select: {
            first_name: true,
            last_name: true,
          },
        },
      },
    });

    if (!existingUser) {
      throw new Error("USER_NOT_FOUND");
    }

    if (existingUser.role === USER_ROLE.Admin && data.role === USER_ROLE.Employee) {
      const adminCount = await tx.user.count({
        where: {
          role: USER_ROLE.Admin,
        },
      });

      if (adminCount <= 1) {
        throw new Error("LAST_ADMIN_CANNOT_BE_DEMOTED");
      }
    }

    const userData: Prisma.UserUpdateInput = {};

    if (data.email !== undefined) {
      userData.email = data.email.trim().toLowerCase();
    }

    if (data.role !== undefined) {
      userData.role = data.role;
    }

    if (passwordHash !== undefined) {
      userData.password_hash = passwordHash;
    }

    if (data.department_id !== undefined) {
      userData.department = data.department_id
        ? { connect: { id: data.department_id } }
        : { disconnect: true };
    }

    if (data.position_id !== undefined) {
      userData.position = data.position_id
        ? { connect: { id: data.position_id } }
        : { disconnect: true };
    }

    if (Object.keys(userData).length > 0) {
      await tx.user.update({
        where: { id },
        data: userData,
      });
    }

    const hasProfileChanges = data.first_name !== undefined || data.last_name !== undefined;

    if (hasProfileChanges) {
      const firstName = data.first_name?.trim() ?? existingUser.profile?.first_name;

      const lastName = data.last_name?.trim() ?? existingUser.profile?.last_name;

      if (!firstName || !lastName) {
        throw new Error("PROFILE_FIELDS_REQUIRED");
      }

      const profileData = {
        first_name: firstName,
        last_name: lastName,
      };

      if (existingUser.profile) {
        await tx.profile.update({
          where: { user_id: id },
          data: profileData,
        });
      } else {
        await tx.profile.create({
          data: {
            ...profileData,
            user: {
              connect: { id },
            },
          },
        });
      }
    }

    return tx.user.findUniqueOrThrow({
      where: { id },
      select: {
        id: true,
        email: true,
        role: true,
        created_at: true,
        department: {
          select: {
            id: true,
            name: true,
          },
        },
        position: {
          select: {
            id: true,
            name: true,
          },
        },
        profile: {
          select: {
            first_name: true,
            last_name: true,
            avatar: true,
          },
        },
      },
    });
  });
};

export const deleteUser = async (id: string, requestingUserId: string) => {
  return prisma.$transaction(async (tx) => {
    const user = await tx.user.findUnique({
      where: { id },
      select: {
        id: true,
        role: true,
      },
    });

    if (!user) {
      throw new Error("USER_NOT_FOUND");
    }

    if (id === requestingUserId) {
      throw new Error("CANNOT_DELETE_SELF");
    }

    if (user.role === USER_ROLE.Admin) {
      const adminCount = await tx.user.count({
        where: {
          role: USER_ROLE.Admin,
        },
      });

      if (adminCount <= 1) {
        throw new Error("LAST_ADMIN_CANNOT_BE_DELETED");
      }
    }

    await tx.user.delete({
      where: { id },
    });
  });
};
