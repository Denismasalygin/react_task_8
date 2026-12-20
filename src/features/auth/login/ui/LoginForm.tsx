"use client";

import { useEffect, useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Link, useRouter } from "@/i18n/navigation";
import { AuthApiError } from "@/features/auth/api/auth.errors";
import { login } from "@/features/auth/api/login.api";
import { useAuthStore } from "@/features/auth/model/auth.store";
import { useAuthTexts } from "@/features/auth/model/auth-texts";
import { AuthForm } from "@/features/auth/ui/AuthForm";
import { createLoginSchema } from "@/shared/lib/validation/login";

import type { LoginFormValues } from "../model/login.type";

import styles from "./LoginForm.module.css";

export function LoginForm() {
  const t = useAuthTexts();
  const router = useRouter();

  const setUser = useAuthStore((state) => state.setUser);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isAuthChecked = useAuthStore((state) => state.isAuthChecked);

  const [serverError, setServerError] = useState("");

  const loginSchema = useMemo(
    () =>
      createLoginSchema({
        emailRequired: t("validation.emailRequired"),
        emailInvalid: t("validation.invalidEmail"),
        passwordRequired: t("validation.passwordRequired"),
      }),
    [t],
  );

  useEffect(() => {
    if (isAuthChecked && isAuthenticated) {
      router.replace("/");
    }
  }, [isAuthChecked, isAuthenticated, router]);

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
            setServerError(t("loginTexts.errors.userNotFound"));
            break;

          case "INVALID_CREDENTIALS":
            setServerError(t("loginTexts.errors.invalidCredentials"));
            break;

          case "EMAIL_ALREADY_USED":
            setServerError(t("loginTexts.errors.emailAlreadyUsed"));
            break;

          default:
            setServerError(t("loginTexts.errors.default"));
        }
      } else {
        setServerError(t("loginTexts.errors.default"));
      }
    }
  };

  return (
    <AuthForm
      onSubmit={handleSubmit(onSubmit)}
      fields={{
        email: {
          register: register("email"),
          label: t("loginTexts.email"),
          error: errors.email?.message,
        },
        password: {
          register: register("password"),
          label: t("loginTexts.password"),
          error: errors.password?.message,
        },
      }}
      texts={{
        submit: t("loginTexts.submit"),
        submitting: t("loginTexts.submitting"),
        showPassword: t("loginTexts.showPassword"),
        hidePassword: t("loginTexts.hidePassword"),
      }}
      serverError={serverError}
      isSubmitting={isSubmitting}
      passwordAutoComplete="current-password"
    >
      <Link href="/auth/forgot-password" className={styles.forgotPassword}>
        {t("loginTexts.forgotPassword")}
      </Link>
    </AuthForm>
  );
}
