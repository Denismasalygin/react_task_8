import { prisma } from "../../lib/prisma";

export const allowedSortFields = ["email", "created_at", "role"] as const;

export type SortField = (typeof allowedSortFields)[number];
export type SortOrder = "asc" | "desc";

interface GetUsersParams {
  search?: string;
  sortBy?: SortField;
  order?: SortOrder;
}

export const getUsers = async ({
  search,
  sortBy = "created_at",
  order = "desc",
}: GetUsersParams) => {
  const users = await prisma.user.findMany({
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

  return users.map((user) => ({
    ...user,
    profile: user.profile
      ? {
          ...user.profile,
          full_name: `${user.profile.first_name} ${user.profile.last_name}`.trim(),
        }
      : null,
  }));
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
