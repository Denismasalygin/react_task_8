"use client";

import { useState } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Alert, Button, Stack, TextField, Typography } from "@mui/material";

import { forgotPassword } from "@/features/auth/api/forgot-password.api";
import { forgotPasswordSchema } from "@/shared/lib/validation/password";
import authStyles from "@/features/auth/ui/AuthForm.module.css";
import linkStyles from "@/features/auth/login/ui/LoginForm.module.css";

import type { ForgotPasswordFormValues } from "../model/forgot-password.types";

export function ForgotPasswordForm() {
  const [serverError, setServerError] = useState("");
  const [message, setMessage] = useState("");
  const [resetUrl, setResetUrl] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (values: ForgotPasswordFormValues) => {
    setServerError("");
    setMessage("");
    setResetUrl("");

    try {
      const result = await forgotPassword(values.email);

      setMessage(result.message);

      if (result.resetUrl) {
        setResetUrl(result.resetUrl);
      }
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Не удалось отправить запрос");
    }
  };

  return (
    <Stack
      component="form"
      className={authStyles.form}
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <div className={authStyles.notificationSlot}>
        {serverError ? (
          <Alert severity="error" className={authStyles.serverError}>
            {serverError}
          </Alert>
        ) : message ? (
          <Alert severity="success" className={authStyles.serverError}>
            {message}
          </Alert>
        ) : (
          <Typography variant="body2" color="text.secondary">
            Введите email, указанный при регистрации.
          </Typography>
        )}
      </div>

      <TextField
        className={authStyles.field}
        label="Email"
        type="email"
        autoComplete="email"
        {...register("email")}
        error={Boolean(errors.email)}
        helperText={errors.email?.message || " "}
        disabled={Boolean(resetUrl)}
      />

      <div className={authStyles.actionSlot}>
        {resetUrl ? (
          <Link href={resetUrl} className={linkStyles.resetLink}>
            Перейти к сбросу пароля
          </Link>
        ) : (
          <Button
            type="submit"
            variant="contained"
            className={authStyles.submitButton}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Отправка..." : "Восстановить пароль"}
          </Button>
        )}
      </div>

      <Link href="/auth/login" className={linkStyles.forgotPassword}>
        Вернуться ко входу
      </Link>
    </Stack>
  );
}
