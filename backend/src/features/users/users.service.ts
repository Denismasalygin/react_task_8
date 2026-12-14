import bcrypt from "bcryptjs";

import { prisma } from "../../lib/prisma";

export const allowedSortFields = ["email", "created_at", "role"] as const;

export type SortField = (typeof allowedSortFields)[number];
export type SortOrder = "asc" | "desc";

interface GetUsersParams {
  search?: string;
  sortBy?: SortField;
  order?: SortOrder;
}

interface CreateUserData {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  role: "Employee" | "Admin";
  department_id?: string | null;
  position_id?: string | null;
}

interface UpdateUserData {
  email?: string;
  first_name?: string;
  last_name?: string;
  role?: "Employee" | "Admin";
  department_id?: string | null;
  position_id?: string | null;
}

export const getUsers = async ({
  search,
  sortBy = "created_at",
  order = "desc",
}: GetUsersParams) => {
  return prisma.user.findMany({
    where: search
      ? {
          OR: [
            { email: { contains: search } },
            {
              profile: {
                is: {
                  OR: [{ first_name: { contains: search } }, { last_name: { contains: search } }],
                },
              },
            },
          ],
        }
      : undefined,
    orderBy: {
      [sortBy]: order,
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
          first_name: true,
          last_name: true,
          avatar: true,
        },
      },
    },
  });
};

export const getUserById = async (id: string) => {
  return prisma.user.findUnique({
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
};

export const createUser = async (data: CreateUserData) => {
  if (data.department_id) {
    const department = await prisma.department.findUnique({
      where: { id: data.department_id },
      select: { id: true },
    });

    if (!department) {
      throw new Error("Department not found");
    }
  }

  if (data.position_id) {
    const position = await prisma.position.findUnique({
      where: { id: data.position_id },
      select: { id: true },
    });

    if (!position) {
      throw new Error("Position not found");
    }
  }

  const password_hash = await bcrypt.hash(data.password, 12);

  return prisma.user.create({
    data: {
      email: data.email,
      password_hash,
      role: data.role,

      ...(data.department_id && {
        department: {
          connect: { id: data.department_id },
        },
      }),

      ...(data.position_id && {
        position: {
          connect: { id: data.position_id },
        },
      }),

      profile: {
        create: {
          first_name: data.first_name,
          last_name: data.last_name,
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

export const updateUser = async (id: string, data: UpdateUserData) => {
  const currentUser = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      role: true,
      profile: {
        select: {
          id: true,
        },
      },
    },
  });

  if (!currentUser) {
    throw new Error("User not found");
  }

  if (data.department_id) {
    const department = await prisma.department.findUnique({
      where: { id: data.department_id },
      select: { id: true },
    });

    if (!department) {
      throw new Error("Department not found");
    }
  }

  if (data.position_id) {
    const position = await prisma.position.findUnique({
      where: { id: data.position_id },
      select: { id: true },
    });

    if (!position) {
      throw new Error("Position not found");
    }
  }

  const isNameUpdated = data.first_name !== undefined || data.last_name !== undefined;

  if (
    !currentUser.profile &&
    isNameUpdated &&
    (data.first_name === undefined || data.last_name === undefined)
  ) {
    throw new Error("First name and last name are required to create a profile");
  }

  return prisma.$transaction(async (tx) => {
    const latestUser = await tx.user.findUnique({
      where: { id },
      select: { role: true },
    });

    if (!latestUser) {
      throw new Error("User not found");
    }

    if (latestUser.role === "Admin" && data.role === "Employee") {
      const adminCount = await tx.user.count({
        where: { role: "Admin" },
      });

      if (adminCount <= 1) {
        throw new Error("Cannot change role of the last admin");
      }
    }

    await tx.user.update({
      where: { id },
      data: {
        ...(data.email !== undefined && { email: data.email }),
        ...(data.role !== undefined && { role: data.role }),

        ...(data.department_id !== undefined && {
          department:
            data.department_id === null
              ? { disconnect: true }
              : { connect: { id: data.department_id } },
        }),

        ...(data.position_id !== undefined && {
          position:
            data.position_id === null
              ? { disconnect: true }
              : { connect: { id: data.position_id } },
        }),
      },
    });

    if (currentUser.profile && isNameUpdated) {
      await tx.profile.update({
        where: { user_id: id },
        data: {
          ...(data.first_name !== undefined && {
            first_name: data.first_name,
          }),
          ...(data.last_name !== undefined && {
            last_name: data.last_name,
          }),
        },
      });
    }

    if (!currentUser.profile && data.first_name !== undefined && data.last_name !== undefined) {
      await tx.profile.create({
        data: {
          user: {
            connect: { id },
          },
          first_name: data.first_name,
          last_name: data.last_name,
        },
      });
    }

    return tx.user.findUnique({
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
            id: true,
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
      throw new Error("User not found");
    }

    if (id === requestingUserId) {
      throw new Error("Cannot delete your own account");
    }

    if (user.role === "Admin") {
      const adminCount = await tx.user.count({
        where: { role: "Admin" },
      });

      if (adminCount <= 1) {
        throw new Error("Cannot delete the last admin");
      }
    }

    await tx.user.delete({
      where: { id },
    });
  });
};
