"use client";

import { useState } from "react";
import { Alert, Button, IconButton, InputAdornment, Stack, TextField } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

import type { AuthFormProps } from "./AuthForm.types";
import styles from "./AuthForm.module.css";

export function AuthForm({
  onSubmit,
  emailRegister,
  passwordRegister,
  emailError,
  passwordError,
  serverError,
  isSubmitting,
  emailLabel,
  passwordLabel,
  submitLabel,
  submittingLabel,
  showPasswordLabel,
  hidePasswordLabel,
  passwordAutoComplete,
  children,
}: AuthFormProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Stack component="form" onSubmit={onSubmit} noValidate className={styles.form}>
      {serverError && (
        <Alert severity="error" className={styles.serverError}>
          {serverError}
        </Alert>
      )}

      <TextField
        {...emailRegister}
        label={emailLabel}
        type="email"
        autoComplete="email"
        error={!!emailError}
        helperText={emailError || " "}
        fullWidth
        className={styles.field}
      />

      <TextField
        {...passwordRegister}
        label={passwordLabel}
        type={showPassword ? "text" : "password"}
        autoComplete={passwordAutoComplete}
        error={!!passwordError}
        helperText={passwordError || " "}
        fullWidth
        className={styles.field}
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  edge="end"
                  aria-label={showPassword ? hidePasswordLabel : showPasswordLabel}
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
      />

      <Button type="submit" disabled={isSubmitting} className={styles.submitButton}>
        {isSubmitting ? submittingLabel : submitLabel}
      </Button>

      {children}
    </Stack>
  );
}
