"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";

import { AuthApiError } from "@/features/auth/api/auth.errors";
import { signup } from "@/features/auth/api/signup.api";
import { useAuthStore } from "@/features/auth/model/auth.store";
import { AuthForm } from "@/features/auth/ui/AuthForm";
import { createSignupSchema } from "@/shared/lib/validation/signup";
import type { SignupFormValues } from "../model/signup.types";

export function SignupForm() {
  const t = useTranslations("Signup");
  const router = useRouter();

  const setUser = useAuthStore((state) => state.setUser);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isAuthChecked = useAuthStore((state) => state.isAuthChecked);

  const [serverError, setServerError] = useState("");

  const signupSchema = createSignupSchema({
    emailRequired: t("errors.emailRequired"),
    emailInvalid: t("errors.emailInvalid"),
    passwordRequired: t("errors.passwordRequired"),
    passwordMinLength: t("errors.passwordMinLength"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    if (isAuthChecked && isAuthenticated) {
      router.replace("/");
    }
  }, [isAuthChecked, isAuthenticated, router]);

  const onSubmit = async (data: SignupFormValues) => {
    setServerError("");

    try {
      const response = await signup(data);

      setUser(response.user);
      router.replace("/");
    } catch (error) {
      if (error instanceof AuthApiError && error.code === "EMAIL_ALREADY_USED") {
        setServerError(t("errors.emailAlreadyUsed"));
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
      passwordAutoComplete="new-password"
    />
  );
}
