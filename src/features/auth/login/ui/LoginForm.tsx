"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { AuthApiError } from "@/features/auth/api/auth.errors";
import { login } from "@/features/auth/api/login.api";
import { useAuthStore } from "@/features/auth/model/auth.store";
import { AuthForm } from "@/features/auth/ui/AuthForm";
import { createLoginSchema } from "@/shared/lib/validation/login";
import type { LoginFormValues } from "../model/login.types";
import styles from "./LoginForm.module.css";

export function LoginForm() {
  const t = useTranslations("Login");
  const router = useRouter();

  const setUser = useAuthStore((state) => state.setUser);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isAuthChecked = useAuthStore((state) => state.isAuthChecked);

  const [serverError, setServerError] = useState("");

  useEffect(() => {
    if (isAuthChecked && isAuthenticated) {
      router.replace("/");
    }
  }, [isAuthChecked, isAuthenticated, router]);

  const loginSchema = createLoginSchema({
    emailRequired: t("errors.emailRequired"),
    emailInvalid: t("errors.emailInvalid"),
    passwordRequired: t("errors.passwordRequired"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setServerError("");

    try {
      const response = await login(data);

      setUser(response.user);
      router.replace("/");
    } catch (error) {
      if (error instanceof AuthApiError) {
        switch (error.code) {
          case "USER_NOT_FOUND":
            setServerError(t("errors.userNotFound"));
            break;

          case "INVALID_CREDENTIALS":
            setServerError(t("errors.invalidCredentials"));
            break;

          case "EMAIL_ALREADY_USED":
            setServerError(t("errors.emailAlreadyUsed"));
            break;

          default:
            setServerError(t("errors.default"));
        }
      } else {
        setServerError(t("errors.default"));
      }
    }
  };

  return (
    <AuthForm
      onSubmit={handleSubmit(onSubmit)}
      fields={{
        email: {
          register: register("email"),
          label: t("email"),
          error: errors.email?.message,
        },
        password: {
          register: register("password"),
          label: t("password"),
          error: errors.password?.message,
        },
      }}
      texts={{
        submit: t("submit"),
        submitting: t("submitting"),
        showPassword: t("showPassword"),
        hidePassword: t("hidePassword"),
      }}
      serverError={serverError}
      isSubmitting={isSubmitting}
      passwordAutoComplete="current-password"
    >
      <Link href="/auth/forgot-password" className={styles.forgotPassword}>
        {t("forgotPassword")}
      </Link>
    </AuthForm>
  );
}
