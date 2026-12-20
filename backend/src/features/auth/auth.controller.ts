import type { Request, Response } from "express";
import { z } from "zod";
import {
  login,
  signup,
  refreshAccessToken,
  revokeRefreshToken,
  requestPasswordReset,
  resetPassword,
} from "./auth.service";
import { prisma } from "../../lib/prisma";

const emailSchema = z.string().trim().email();

const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_BYTES = 72;

const isPasswordLengthValid = (password: string) => {
  const passwordBytes = Buffer.byteLength(password, "utf8");

  return password.length >= MIN_PASSWORD_LENGTH && passwordBytes <= MAX_PASSWORD_BYTES;
};

const ACCESS_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: 15 * 60 * 1000,
};

const REFRESH_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/api/auth",
  maxAge: 30 * 24 * 60 * 60 * 1000,
};

const setAuthCookies = (res: Response, accessToken: string, refreshToken: string) => {
  res.cookie("token", accessToken, ACCESS_COOKIE_OPTIONS);
  res.cookie("refreshToken", refreshToken, REFRESH_COOKIE_OPTIONS);
};

const clearAuthCookies = (res: Response) => {
  res.clearCookie("token", {
    ...ACCESS_COOKIE_OPTIONS,
    maxAge: undefined,
  });

  res.clearCookie("refreshToken", {
    ...REFRESH_COOKIE_OPTIONS,
    maxAge: undefined,
  });
};

export const signupController = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ message: "Email and password are required" });
      return;
    }

    if (typeof password !== "string") {
      res.status(400).json({ message: "Invalid input" });
      return;
    }

    const emailValidation = emailSchema.safeParse(email);

    if (!emailValidation.success) {
      res.status(400).json({ message: "Invalid email address" });
      return;
    }

    if (!isPasswordLengthValid(password)) {
      res.status(400).json({
        message: "Password must be at least 8 characters and no more than 72 bytes",
      });
      return;
    }

    const result = await signup(emailValidation.data.toLowerCase(), password);

    setAuthCookies(res, result.token, result.refreshToken);
    res.status(201).json({ user: result.user });
  } catch (error) {
    if (error instanceof Error && error.message === "EMAIL_ALREADY_EXISTS") {
      res.status(409).json({ message: "Email is already registered" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const loginController = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ message: "Email and password are required" });
      return;
    }

    if (typeof password !== "string") {
      res.status(400).json({ message: "Invalid input" });
      return;
    }

    const emailValidation = emailSchema.safeParse(email);

    if (!emailValidation.success) {
      res.status(400).json({ message: "Invalid email address" });
      return;
    }

    const result = await login(emailValidation.data.toLowerCase(), password);

    setAuthCookies(res, result.token, result.refreshToken);
    res.status(200).json({ user: result.user });
  } catch (error) {
    if (error instanceof Error && error.message === "INVALID_CREDENTIALS") {
      res.status(401).json({ message: "Invalid email or password" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const refreshController = async (req: Request, res: Response) => {
  try {
    const refreshToken = req.cookies?.refreshToken;

    if (!refreshToken || typeof refreshToken !== "string") {
      res.status(401).json({ message: "Refresh token is required" });
      return;
    }

    const result = await refreshAccessToken(refreshToken);

    setAuthCookies(res, result.token, result.refreshToken);
    res.status(200).json({ message: "Tokens refreshed successfully" });
  } catch (error) {
    clearAuthCookies(res);

    if (
      error instanceof Error &&
      ["INVALID_REFRESH_TOKEN", "REFRESH_TOKEN_REUSED", "EXPIRED_REFRESH_TOKEN"].includes(
        error.message,
      )
    ) {
      res.status(401).json({ message: "Session expired. Please log in again." });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const logoutController = async (_req: Request, res: Response) => {
  try {
    const refreshToken = _req.cookies?.refreshToken;

    if (refreshToken && typeof refreshToken === "string") {
      await revokeRefreshToken(refreshToken);
    }

    clearAuthCookies(res);

    res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    console.error(error);
    clearAuthCookies(res);
    res.status(500).json({ message: "Internal server error" });
  }
};

const SUPPORTED_LOCALES = ["ru", "en"] as const;

const getResetPasswordUrl = (token: string, locale: string) => {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;

  if (!appUrl) {
    throw new Error("NEXT_PUBLIC_APP_URL is not configured");
  }

  const normalizedLocale = SUPPORTED_LOCALES.includes(locale as (typeof SUPPORTED_LOCALES)[number])
    ? locale
    : "ru";

  const url = new URL(`/${normalizedLocale}/auth/reset-password`, appUrl);

  url.searchParams.set("token", token);

  return url.toString();
};

export const forgotPasswordController = async (req: Request, res: Response) => {
  try {
    const { email, locale } = req.body;

    const emailValidation = emailSchema.safeParse(email);

    if (!emailValidation.success) {
      res.status(400).json({ message: "Valid email is required" });
      return;
    }

    const token = await requestPasswordReset(emailValidation.data.toLowerCase());

    const shouldExposeResetUrl = process.env.ENABLE_PASSWORD_RESET_URL === "true";

    const response: {
      message: string;
      resetUrl?: string;
    } = {
      message: "If an account with this email exists, a password reset link has been generated.",
    };

    if (token && shouldExposeResetUrl) {
      response.resetUrl = getResetPasswordUrl(token, typeof locale === "string" ? locale : "ru");
    }

    res.status(200).json(response);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const resetPasswordController = async (req: Request, res: Response) => {
  try {
    const { token, newPassword } = req.body;

    if (typeof token !== "string" || !token || typeof newPassword !== "string") {
      res.status(400).json({
        message: "Valid token and password are required",
      });
      return;
    }

    if (!isPasswordLengthValid(newPassword)) {
      res.status(400).json({
        message: "Password must be at least 8 characters and no more than 72 bytes",
      });
      return;
    }

    await resetPassword(token, newPassword);

    clearAuthCookies(res);

    res.status(200).json({
      message: "Password has been reset successfully",
    });
  } catch (error) {
    if (error instanceof Error && error.message === "INVALID_RESET_TOKEN") {
      res.status(400).json({ message: "Invalid or expired reset token" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const meController = async (req: Request, res: Response) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.userId },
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

    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    res.json({
      user: {
        ...user,
        profile: user.profile
          ? {
              ...user.profile,
              full_name: `${user.profile.first_name} ${user.profile.last_name}`.trim(),
            }
          : null,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
