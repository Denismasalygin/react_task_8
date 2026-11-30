"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Alert, Button, IconButton, InputAdornment, Stack, TextField } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { signupSchema } from "@/shared/lib/validation/signup";
import { AuthApiError, signup } from "@/features/auth/api/auth.api";
import { useAuthStore } from "@/features/auth/model/auth.store";
import { signupTexts } from "@/features/auth/model/auth-texts";
import type { SignupFormValues } from "../model/signup.types";
import styles from "./SignupForm.module.css";

export function SignupForm() {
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
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: SignupFormValues) => {
    setServerError("");

    try {
      const response = await signup(data);

      setUser(response.user);
      router.replace("/");
    } catch (error) {
      if (error instanceof AuthApiError) {
        if (error.code === "EMAIL_ALREADY_USED") {
          setServerError(signupTexts.errors.emailAlreadyUsed);
        } else {
          setServerError(signupTexts.errors.default);
        }
      } else {
        setServerError(signupTexts.errors.default);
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
        label={signupTexts.email}
        type="email"
        autoComplete="email"
        error={!!errors.email}
        helperText={errors.email?.message}
        fullWidth
        className={styles.field}
      />

      <TextField
        {...register("password")}
        label={signupTexts.password}
        type={showPassword ? "text" : "password"}
        autoComplete="new-password"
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
                  aria-label={showPassword ? signupTexts.hidePassword : signupTexts.showPassword}
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
      />

      <Button type="submit" disabled={isSubmitting} className={styles.submitButton}>
        {isSubmitting ? signupTexts.submitting : signupTexts.submit}
      </Button>
    </Stack>
  );
}
