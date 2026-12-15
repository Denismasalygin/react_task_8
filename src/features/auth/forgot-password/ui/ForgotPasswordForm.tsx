"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Alert, Button, Stack, TextField, Typography } from "@mui/material";

import { forgotPassword } from "@/features/auth/api/forgot-password.api";
import { createForgotPasswordSchema } from "@/shared/lib/validation/password";
import authStyles from "@/features/auth/ui/AuthForm.module.css";
import linkStyles from "@/features/auth/login/ui/LoginForm.module.css";

import type { ForgotPasswordFormValues } from "../model/forgot-password.types";

export function ForgotPasswordForm() {
  const t = useTranslations("ForgotPassword");
  const locale = useLocale();

  const [serverError, setServerError] = useState("");
  const [message, setMessage] = useState("");
  const [resetUrl, setResetUrl] = useState("");

  const forgotPasswordSchema = createForgotPasswordSchema({
    emailRequired: t("errors.emailRequired"),
    emailInvalid: t("errors.emailInvalid"),
  });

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
      const result = await forgotPassword(values.email, locale);

      setMessage(t("requestSuccess"));

      if (result.resetUrl) {
        setResetUrl(result.resetUrl);
      }
    } catch {
      setServerError(t("errors.default"));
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
            {t("description")}
          </Typography>
        )}
      </div>

      <TextField
        className={authStyles.field}
        label={t("email")}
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
            {t("resetLink")}
          </Link>
        ) : (
          <Button
            type="submit"
            variant="contained"
            className={authStyles.submitButton}
            disabled={isSubmitting}
          >
            {isSubmitting ? t("submitting") : t("submit")}
          </Button>
        )}
      </div>

      <Link href="/auth/login" className={linkStyles.forgotPassword}>
        {t("backToLogin")}
      </Link>
    </Stack>
  );
}
