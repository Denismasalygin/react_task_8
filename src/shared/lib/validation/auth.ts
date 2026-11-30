import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().min(1, "Введите email").email("Введите корректный email"),

  password: z.string().min(1, "Введите пароль"),
});

export const signupSchema = z.object({
  email: z.string().min(1, "Введите email").email("Введите корректный email"),

  password: z
    .string()
    .min(1, "Введите пароль")
    .min(8, "Пароль должен содержать минимум 8 символов"),
});
export const forgotPasswordSchema = z.object({
  email: z.string().min(1, "Введите email").email("Введите корректный email"),
});

export const resetPasswordSchema = z
  .object({
    password: z.string().min(8, "Пароль должен содержать минимум 8 символов"),
    confirmPassword: z.string().min(1, "Повторите пароль"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Пароли не совпадают",
    path: ["confirmPassword"],
  });
