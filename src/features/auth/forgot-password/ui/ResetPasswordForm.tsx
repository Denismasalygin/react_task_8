"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Alert, Button, Stack, TextField } from "@mui/material";

import { resetPassword } from "@/features/auth/api/reset-password.api";
import { resetPasswordSchema } from "@/shared/lib/validation/password";
import authStyles from "@/features/auth/ui/AuthForm.module.css";
import linkStyles from "@/features/auth/login/ui/LoginForm.module.css";

import type { ResetPasswordFormValues } from "../model/reset-password.types";

export function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const router = useRouter();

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
      <Alert severity="error" className={authStyles.serverError}>
        Ссылка для сброса пароля недействительна или отсутствует.
      </Alert>
    );
  }

  return (
    <Stack
      component="form"
      className={authStyles.form}
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      {serverError && (
        <Alert severity="error" className={authStyles.serverError}>
          {serverError}
        </Alert>
      )}

      {success && (
        <Alert severity="success" className={authStyles.serverError}>
          Пароль изменён. Выполняется переход ко входу...
        </Alert>
      )}

      <TextField
        className={authStyles.field}
        label="Новый пароль"
        type="password"
        autoComplete="new-password"
        {...register("password")}
        error={Boolean(errors.password)}
        helperText={errors.password?.message}
      />

      <TextField
        className={authStyles.field}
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
        className={authStyles.submitButton}
        disabled={isSubmitting || success}
      >
        {isSubmitting ? "Сохранение..." : "Изменить пароль"}
      </Button>

      <Link href="/auth/login" className={linkStyles.forgotPassword}>
        Вернуться ко входу
      </Link>
    </Stack>
  );
}
