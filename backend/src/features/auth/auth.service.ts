import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { createHash, randomBytes } from "node:crypto";
import { prisma } from "../../lib/prisma";
import { Prisma } from "@prisma/client";

const ACCESS_TOKEN_TTL = (process.env.ACCESS_TOKEN_TTL ?? "15m") as jwt.SignOptions["expiresIn"];
const REFRESH_TOKEN_TTL_DAYS = Number(process.env.REFRESH_TOKEN_TTL_DAYS ?? 7);

if (!Number.isInteger(REFRESH_TOKEN_TTL_DAYS) || REFRESH_TOKEN_TTL_DAYS <= 0) {
  throw new Error("REFRESH_TOKEN_TTL_DAYS must be a positive integer");
}

const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not configured");
  }

  return secret;
};

const createAccessToken = (userId: string, role: string) => {
  return jwt.sign({ userId, role }, getJwtSecret(), {
    expiresIn: ACCESS_TOKEN_TTL,
  });
};

const hashRefreshToken = (token: string) => {
  return createHash("sha256").update(token).digest("hex");
};

const createRefreshToken = async (userId: string, familyId?: string) => {
  const token = randomBytes(64).toString("hex");
  const expiresAt = new Date();

  expiresAt.setDate(expiresAt.getDate() + REFRESH_TOKEN_TTL_DAYS);

  await prisma.refreshToken.create({
    data: {
      token_hash: hashRefreshToken(token),
      family_id: familyId ?? randomBytes(16).toString("hex"),
      expires_at: expiresAt,
      user_id: userId,
    },
  });

  return token;
};

const createTokenPair = async (userId: string, role: string) => {
  const token = createAccessToken(userId, role);
  const refreshToken = await createRefreshToken(userId);

  return { token, refreshToken };
};

const getFullName = (firstName: string | null, lastName: string | null) => {
  return [firstName, lastName].filter(Boolean).join(" ");
};

export const signup = async (email: string, password: string) => {
  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    throw new Error("EMAIL_ALREADY_EXISTS");
  }

  const passwordHash = await bcrypt.hash(password, 12);

  let user;

  try {
    user = await prisma.user.create({
      data: {
        email,
        password_hash: passwordHash,
        profile: {
          create: {
            first_name: "",
            last_name: "",
          },
        },
      },
      select: {
        id: true,
        email: true,
        role: true,
        profile: {
          select: {
            first_name: true,
            last_name: true,
            avatar: true,
          },
        },
      },
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      throw new Error("EMAIL_ALREADY_EXISTS");
    }

    throw error;
  }

  const tokens = await createTokenPair(user.id, user.role);

  return {
    user: {
      ...user,
      profile: user.profile
        ? {
            ...user.profile,
            full_name: getFullName(user.profile.first_name, user.profile.last_name),
          }
        : null,
    },
    ...tokens,
  };
};

export const login = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({
    where: { email },
    include: { profile: true },
  });

  if (!user || !user.password_hash) {
    throw new Error("INVALID_CREDENTIALS");
  }

  const isPasswordValid = await bcrypt.compare(password, user.password_hash);

  if (!isPasswordValid) {
    throw new Error("INVALID_CREDENTIALS");
  }

  const tokens = await createTokenPair(user.id, user.role);

  return {
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
      profile: user.profile
        ? {
            first_name: user.profile.first_name,
            last_name: user.profile.last_name,
            full_name: getFullName(user.profile.first_name, user.profile.last_name),
            avatar: user.profile.avatar,
          }
        : null,
    },
    ...tokens,
  };
};

export const refreshAccessToken = async (refreshToken: string) => {
  const tokenHash = hashRefreshToken(refreshToken);

  const storedToken = await prisma.refreshToken.findUnique({
    where: { token_hash: tokenHash },
  });

  if (!storedToken) {
    throw new Error("INVALID_REFRESH_TOKEN");
  }

  if (storedToken.revoked_at) {
    await prisma.refreshToken.updateMany({
      where: {
        family_id: storedToken.family_id,
        revoked_at: null,
      },
      data: {
        revoked_at: new Date(),
      },
    });

    throw new Error("REFRESH_TOKEN_REUSED");
  }

  if (storedToken.expires_at <= new Date()) {
    await prisma.refreshToken.update({
      where: { id: storedToken.id },
      data: { revoked_at: new Date() },
    });

    throw new Error("EXPIRED_REFRESH_TOKEN");
  }

  const user = await prisma.user.findUnique({
    where: { id: storedToken.user_id },
    select: { role: true },
  });

  if (!user) {
    throw new Error("INVALID_REFRESH_TOKEN");
  }

  const newRefreshToken = await createRefreshToken(storedToken.user_id, storedToken.family_id);

  await prisma.refreshToken.update({
    where: { id: storedToken.id },
    data: { revoked_at: new Date() },
  });

  return {
    token: createAccessToken(storedToken.user_id, user.role),
    refreshToken: newRefreshToken,
  };
};

export const revokeRefreshToken = async (refreshToken: string) => {
  await prisma.refreshToken.updateMany({
    where: {
      token_hash: hashRefreshToken(refreshToken),
      revoked_at: null,
    },
    data: {
      revoked_at: new Date(),
    },
  });
};

export const requestPasswordReset = async (email: string) => {
  const user = await prisma.user.findUnique({
    where: { email },
    select: { id: true },
  });

  if (!user) {
    return null;
  }

  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

  await prisma.passwordResetToken.create({
    data: {
      token_hash: hashRefreshToken(token),
      expires_at: expiresAt,
      user_id: user.id,
    },
  });

  return token;
};

export const resetPassword = async (token: string, newPassword: string) => {
  const tokenHash = hashRefreshToken(token);

  const storedToken = await prisma.passwordResetToken.findUnique({
    where: { token_hash: tokenHash },
  });

  if (!storedToken || storedToken.used_at || storedToken.expires_at <= new Date()) {
    throw new Error("INVALID_RESET_TOKEN");
  }

  const passwordHash = await bcrypt.hash(newPassword, 12);
  const now = new Date();

  await prisma.$transaction(async (tx) => {
    const result = await tx.passwordResetToken.updateMany({
      where: {
        id: storedToken.id,
        used_at: null,
        expires_at: { gt: now },
      },
      data: { used_at: now },
    });

    if (result.count !== 1) {
      throw new Error("INVALID_RESET_TOKEN");
    }

    await tx.user.update({
      where: { id: storedToken.user_id },
      data: { password_hash: passwordHash },
    });

    await tx.refreshToken.updateMany({
      where: {
        user_id: storedToken.user_id,
        revoked_at: null,
      },
      data: { revoked_at: now },
    });
  });
};
