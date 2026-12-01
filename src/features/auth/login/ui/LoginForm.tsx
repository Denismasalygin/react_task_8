"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { loginSchema } from "@/shared/lib/validation/login";
import { login } from "@/features/auth/api/login.api";
import { AuthApiError } from "@/features/auth/api/auth.errors";
import { useAuthStore } from "@/features/auth/model/auth.store";
import { loginTexts } from "@/features/auth/model/auth-texts";
import { AuthForm } from "@/features/auth/ui/AuthForm";
import type { LoginFormValues } from "../model/login.types";
import styles from "./LoginForm.module.css";

export function LoginForm() {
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
            setServerError(loginTexts.errors.userNotFound);
            break;

          case "INVALID_CREDENTIALS":
            setServerError(loginTexts.errors.invalidCredentials);
            break;

          case "EMAIL_ALREADY_USED":
            setServerError(loginTexts.errors.emailAlreadyUsed);
            break;

          default:
            setServerError(loginTexts.errors.default);
        }
      } else {
        setServerError(loginTexts.errors.default);
      }
    }
  };

  return (
    <AuthForm
      onSubmit={handleSubmit(onSubmit)}
      emailRegister={register("email")}
      passwordRegister={register("password")}
      emailError={errors.email?.message}
      passwordError={errors.password?.message}
      serverError={serverError}
      isSubmitting={isSubmitting}
      emailLabel={loginTexts.email}
      passwordLabel={loginTexts.password}
      submitLabel={loginTexts.submit}
      submittingLabel={loginTexts.submitting}
      showPasswordLabel={loginTexts.showPassword}
      hidePasswordLabel={loginTexts.hidePassword}
      passwordAutoComplete="current-password"
    >
      <Link href="/auth/forgot-password" className={styles.forgotPassword}>
        {loginTexts.forgotPassword}
      </Link>
    </AuthForm>
  );
}
