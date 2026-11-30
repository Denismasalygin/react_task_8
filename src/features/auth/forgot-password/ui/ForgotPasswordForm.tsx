"use client";

import { useState } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Alert, Button, Stack, TextField, Typography } from "@mui/material";

import { forgotPassword } from "@/features/auth/api/auth.api";
import { forgotPasswordSchema } from "@/shared/lib/validation/password";

import styles from "../../login/ui/LoginForm.module.css";

type ForgotPasswordFormValues = {
  email: string;
};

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
    <Stack component="form" className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      {serverError && (
        <Alert severity="error" className={styles.serverError}>
          {serverError}
        </Alert>
      )}

      {!message && (
        <Typography variant="body2" color="text.secondary">
          Введите email, указанный при регистрации.
        </Typography>
      )}

      {message && (
        <Alert severity="success" className={styles.serverError}>
          {message}
        </Alert>
      )}

      <TextField
        className={styles.field}
        label="Email"
        type="email"
        autoComplete="email"
        {...register("email")}
        error={Boolean(errors.email)}
        helperText={errors.email?.message}
        disabled={Boolean(resetUrl)}
      />

      {resetUrl ? (
        <Link href={resetUrl} className={styles.resetLink}>
          Перейти к сбросу пароля
        </Link>
      ) : (
        <Button
          type="submit"
          variant="contained"
          className={styles.submitButton}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Отправка..." : "Восстановить пароль"}
        </Button>
      )}

      <Link href="/auth/login" className={styles.forgotPassword}>
        Вернуться ко входу
      </Link>
    </Stack>
  );
}
