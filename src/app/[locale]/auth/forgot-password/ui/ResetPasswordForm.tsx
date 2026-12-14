"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Alert, Button, Stack, TextField } from "@mui/material";

import { resetPassword } from "@/features/auth/api/reset-password.api";
import { createResetPasswordSchema } from "@/shared/lib/validation/password";

import styles from "../../login/ui/LoginForm.module.css";

type ResetPasswordFormValues = {
  password: string;
  confirmPassword: string;
};

export function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const resetPasswordSchema = createResetPasswordSchema({
    passwordMinLength: "Пароль должен содержать минимум 8 символов",
    confirmPasswordRequired: "Подтвердите пароль",
    passwordsDoNotMatch: "Пароли не совпадают",
  });

  const token = searchParams?.get("token") ?? null;

  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values: ResetPasswordFormValues) => {
    if (!token) {
      setServerError("Ссылка для сброса пароля недействительна");
      return;
    }

    setServerError("");

    try {
      await resetPassword({
        token,
        newPassword: values.password,
      });

      setSuccess(true);

      setTimeout(() => {
        router.push("/auth/login");
      }, 2000);
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Не удалось изменить пароль");
    }
  };

  if (!token) {
    return (
      <Alert severity="error" className={styles.serverError}>
        Ссылка для сброса пароля недействительна или отсутствует.
      </Alert>
    );
  }

  return (
    <Stack component="form" className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      {serverError && (
        <Alert severity="error" className={styles.serverError}>
          {serverError}
        </Alert>
      )}

      {success && (
        <Alert severity="success" className={styles.serverError}>
          Пароль изменён. Выполняется переход ко входу...
        </Alert>
      )}

      <TextField
        className={styles.field}
        label="Новый пароль"
        type="password"
        autoComplete="new-password"
        {...register("password")}
        error={Boolean(errors.password)}
        helperText={errors.password?.message}
      />

      <TextField
        className={styles.field}
        label="Повторите пароль"
        type="password"
        autoComplete="new-password"
        {...register("confirmPassword")}
        error={Boolean(errors.confirmPassword)}
        helperText={errors.confirmPassword?.message}
      />

      <Button
        type="submit"
        variant="contained"
        className={styles.submitButton}
        disabled={isSubmitting || success}
      >
        {isSubmitting ? "Сохранение..." : "Изменить пароль"}
      </Button>

      <Link href="/auth/login" className={styles.forgotPassword}>
        Вернуться ко входу
      </Link>
    </Stack>
  );
}
