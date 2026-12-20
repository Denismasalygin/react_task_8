"use client";

import { useEffect, useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { useRouter } from "@/i18n/navigation";
import { AuthApiError } from "@/features/auth/api/auth.errors";
import { signup } from "@/features/auth/api/signup.api";
import { useAuthStore } from "@/features/auth/model/auth.store";
import { useAuthTexts } from "@/features/auth/model/auth-texts";
import { AuthForm } from "@/features/auth/ui/AuthForm";
import { createSignupSchema } from "@/shared/lib/validation/signup";

import type { SignupFormValues } from "../model/signup.type";

export function SignupForm() {
  const t = useAuthTexts();
  const router = useRouter();

  const setUser = useAuthStore((state) => state.setUser);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isAuthChecked = useAuthStore((state) => state.isAuthChecked);

  const [serverError, setServerError] = useState("");

  const signupSchema = useMemo(
    () =>
      createSignupSchema({
        emailRequired: t("validation.emailRequired"),
        emailInvalid: t("validation.invalidEmail"),
        passwordRequired: t("validation.passwordRequired"),
        passwordMinLength: t("validation.shortPassword"),
      }),
    [t],
  );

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
        setServerError(t("signupTexts.errors.emailAlreadyUsed"));
      } else {
        setServerError(t("signupTexts.errors.default"));
      }
    }
  };

  return (
    <AuthForm
      onSubmit={handleSubmit(onSubmit)}
      fields={{
        email: {
          register: register("email"),
          label: t("signupTexts.email"),
          error: errors.email?.message,
        },
        password: {
          register: register("password"),
          label: t("signupTexts.password"),
          error: errors.password?.message,
        },
      }}
      texts={{
        submit: t("signupTexts.submit"),
        submitting: t("signupTexts.submitting"),
        showPassword: t("signupTexts.showPassword"),
        hidePassword: t("signupTexts.hidePassword"),
      }}
      serverError={serverError}
      isSubmitting={isSubmitting}
      passwordAutoComplete="new-password"
    />
  );
}
