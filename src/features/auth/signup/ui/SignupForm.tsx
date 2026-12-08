"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { signupSchema } from "@/shared/lib/validation/signup";
import { signup } from "@/features/auth/api/signup.api";
import { AuthApiError } from "@/features/auth/api/auth.errors";
import { useAuthStore } from "@/features/auth/model/auth.store";
import { signupTexts } from "@/features/auth/model/auth-texts";
import { AuthForm } from "@/features/auth/ui/AuthForm";
import type { SignupFormValues } from "../model/signup.types";

export function SignupForm() {
  const router = useRouter();

  const setUser = useAuthStore((state) => state.setUser);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isAuthChecked = useAuthStore((state) => state.isAuthChecked);

  const [serverError, setServerError] = useState("");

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
        setServerError(signupTexts.errors.emailAlreadyUsed);
      } else {
        setServerError(signupTexts.errors.default);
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
      emailLabel={signupTexts.email}
      passwordLabel={signupTexts.password}
      submitLabel={signupTexts.submit}
      submittingLabel={signupTexts.submitting}
      showPasswordLabel={signupTexts.showPassword}
      hidePasswordLabel={signupTexts.hidePassword}
      passwordAutoComplete="new-password"
    />
  );
}
