"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Alert, Button, IconButton, InputAdornment, Stack, TextField } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { loginSchema } from "@/shared/lib/validation/login";
import { AuthApiError, login } from "@/features/auth/api/auth.api";
import { useAuthStore } from "@/features/auth/model/auth.store";
import { loginTexts } from "@/features/auth/model/auth-texts";
import type { LoginFormValues } from "../model/login.types";
import styles from "./LoginForm.module.css";

export function LoginForm() {
  const router = useRouter();

  const setUser = useAuthStore((state) => state.setUser);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isAuthChecked = useAuthStore((state) => state.isAuthChecked);

  const [showPassword, setShowPassword] = useState(false);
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
    <Stack component="form" onSubmit={handleSubmit(onSubmit)} noValidate className={styles.form}>
      {serverError && (
        <Alert severity="error" className={styles.serverError}>
          {serverError}
        </Alert>
      )}

      <TextField
        {...register("email")}
        label={loginTexts.email}
        type="email"
        autoComplete="email"
        error={!!errors.email}
        helperText={errors.email?.message}
        fullWidth
        className={styles.field}
      />

      <TextField
        {...register("password")}
        label={loginTexts.password}
        type={showPassword ? "text" : "password"}
        autoComplete="current-password"
        error={!!errors.password}
        helperText={errors.password?.message}
        fullWidth
        className={styles.field}
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowPassword((prev) => !prev)}
                  edge="end"
                  aria-label={showPassword ? loginTexts.hidePassword : loginTexts.showPassword}
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
      />

      <Button type="submit" disabled={isSubmitting} className={styles.submitButton}>
        {isSubmitting ? loginTexts.submitting : loginTexts.submit}
      </Button>

      <Link href="/auth/forgot-password" className={styles.forgotPassword}>
        {loginTexts.forgotPassword}
      </Link>
    </Stack>
  );
}
