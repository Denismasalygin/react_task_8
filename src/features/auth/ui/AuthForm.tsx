"use client";

import { useState } from "react";
import { Alert, Button, IconButton, InputAdornment, Stack, TextField } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

import type { AuthFormProps } from "./AuthForm.types";
import styles from "./AuthForm.module.css";

export function AuthForm({
  onSubmit,
  fields,
  texts,
  serverError,
  isSubmitting,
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
        {...fields.email.register}
        label={fields.email.label}
        type="email"
        autoComplete="email"
        error={!!fields.email.error}
        helperText={fields.email.error || " "}
        fullWidth
        className={styles.field}
      />

      <TextField
        {...fields.password.register}
        label={fields.password.label}
        type={showPassword ? "text" : "password"}
        autoComplete={passwordAutoComplete}
        error={!!fields.password.error}
        helperText={fields.password.error || " "}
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
                  aria-label={showPassword ? texts.hidePassword : texts.showPassword}
                  className={styles.passwordToggle}
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
      />

      <Button type="submit" disabled={isSubmitting} className={styles.submitButton}>
        {isSubmitting ? texts.submitting : texts.submit}
      </Button>

      {children}
    </Stack>
  );
}
