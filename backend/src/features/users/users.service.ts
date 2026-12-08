import { prisma } from "../../lib/prisma";

interface GetUsersParams {
  search?: string;
  sortBy?: string;
  order?: string;
}

const allowedSortFields = ["email", "created_at", "role"] as const;

type SortField = (typeof allowedSortFields)[number];

export const getUsers = async ({ search, sortBy, order }: GetUsersParams) => {
  const sortField: SortField = allowedSortFields.includes(sortBy as SortField)
    ? (sortBy as SortField)
    : "created_at";

  const sortOrder = order === "asc" ? "asc" : "desc";

  return prisma.user.findMany({
    where: search
      ? {
          OR: [
            { email: { contains: search } },
            {
              profile: {
                is: {
                  full_name: { contains: search },
                },
              },
            },
          ],
        }
      : undefined,
    orderBy: {
      [sortField]: sortOrder,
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
          full_name: true,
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
