import type { Request, Response } from "express";
import {
  login,
  signup,
  refreshAccessToken,
  revokeRefreshToken,
  requestPasswordReset,
  resetPassword,
} from "./auth.service";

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
  path: "/",
  maxAge: 30 * 24 * 60 * 60 * 1000,
};

const setAuthCookies = (res: Response, accessToken: string, refreshToken: string) => {
  res.cookie("token", accessToken, ACCESS_COOKIE_OPTIONS);
  res.cookie("refreshToken", refreshToken, REFRESH_COOKIE_OPTIONS);
};

const clearAuthCookies = (res: Response) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });

  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });
};

export const signupController = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ message: "Email and password are required" });
      return;
    }

    if (typeof email !== "string" || typeof password !== "string") {
      res.status(400).json({ message: "Invalid input" });
      return;
    }

    if (password.length < 8) {
      res.status(400).json({
        message: "Password must be at least 8 characters",
      });
      return;
    }

    const result = await signup(email.trim().toLowerCase(), password);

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

    if (typeof email !== "string" || typeof password !== "string") {
      res.status(400).json({ message: "Invalid input" });
      return;
    }

    const result = await login(email.trim().toLowerCase(), password);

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

export const forgotPasswordController = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;

    if (typeof email !== "string" || !email.trim()) {
      res.status(400).json({ message: "Valid email is required" });
      return;
    }

    const token = await requestPasswordReset(email.trim().toLowerCase());

    const response: {
      message: string;
      resetUrl?: string;
    } = {
      message: "Если аккаунт с таким email существует, ссылка для сброса пароля сформирована.",
    };

    if (token && process.env.NODE_ENV !== "production") {
      response.resetUrl = `http://localhost:3000/auth/reset-password?token=${token}`;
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

    if (
      typeof token !== "string" ||
      !token ||
      typeof newPassword !== "string" ||
      newPassword.length < 8
    ) {
      res.status(400).json({
        message: "Valid token and password of at least 8 characters are required",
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
