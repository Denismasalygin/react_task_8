"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Alert, Button, Stack, TextField } from "@mui/material";

import { resetPassword } from "@/features/auth/api/reset-password.api";
import { createResetPasswordSchema } from "@/shared/lib/validation/password";
import authStyles from "@/features/auth/ui/AuthForm.module.css";
import linkStyles from "@/features/auth/login/ui/LoginForm.module.css";

import type { ResetPasswordFormValues } from "../model/reset-password.types";

export function ResetPasswordForm() {
  const t = useTranslations("ResetPassword");

  const searchParams = useSearchParams();
  const router = useRouter();

  const token = searchParams?.get("token") ?? null;

  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState(false);

  const resetPasswordSchema = createResetPasswordSchema({
    passwordMinLength: t("errors.passwordMinLength"),
    confirmPasswordRequired: t("errors.confirmPasswordRequired"),
    passwordsDoNotMatch: t("errors.passwordsDoNotMatch"),
  });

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
      setServerError(t("errors.invalidToken"));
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
    } catch {
      setServerError(t("errors.default"));
    }
  };

  if (!token) {
    return (
      <Alert severity="error" className={authStyles.serverError}>
        {t("errors.invalidToken")}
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
          {t("success")}
        </Alert>
      )}

      <TextField
        className={authStyles.field}
        label={t("password")}
        type="password"
        autoComplete="new-password"
        {...register("password")}
        error={Boolean(errors.password)}
        helperText={errors.password?.message || " "}
        disabled={success}
      />

      <TextField
        className={authStyles.field}
        label={t("confirmPassword")}
        type="password"
        autoComplete="new-password"
        {...register("confirmPassword")}
        error={Boolean(errors.confirmPassword)}
        helperText={errors.confirmPassword?.message || " "}
        disabled={success}
      />

      <Button
        type="submit"
        variant="contained"
        className={authStyles.submitButton}
        disabled={isSubmitting || success}
      >
        {isSubmitting ? t("submitting") : t("submit")}
      </Button>

      <Link href="/auth/login" className={linkStyles.forgotPassword}>
        {t("backToLogin")}
      </Link>
    </Stack>
  );
}
