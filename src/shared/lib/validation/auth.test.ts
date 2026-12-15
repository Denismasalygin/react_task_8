import { createSignupSchema } from "./signup";
import { createLoginSchema } from "./login";
import { describe, expect, it } from "vitest";

const commonMessages = {
  emailRequired: "Email is required",
  emailInvalid: "Invalid email",
  passwordRequired: "Password is required",
};

const loginMessages = {
  ...commonMessages,
};

const signupMessages = {
  ...commonMessages,
  passwordMinLength: "Password must contain at least 8 characters",
};

const loginSchema = createLoginSchema(loginMessages);
const signupSchema = createSignupSchema(signupMessages);

describe("loginSchema", () => {
  it("accepts valid credentials", () => {
    const result = loginSchema.safeParse({
      email: "test@example.com",
      password: "password",
    });

    expect(result.success).toBe(true);
  });

  it("rejects empty email", () => {
    const result = loginSchema.safeParse({
      email: "",
      password: "password",
    });

    expect(result.success).toBe(false);
  });

  it("rejects invalid email", () => {
    const result = loginSchema.safeParse({
      email: "invalid-email",
      password: "password",
    });

    expect(result.success).toBe(false);
  });

  it("rejects empty password", () => {
    const result = loginSchema.safeParse({
      email: "test@example.com",
      password: "",
    });

    expect(result.success).toBe(false);
  });
});

describe("signupSchema", () => {
  it("accepts valid credentials", () => {
    const result = signupSchema.safeParse({
      email: "test@example.com",
      password: "password123",
    });

    expect(result.success).toBe(true);
  });

  it("rejects password shorter than 8 characters", () => {
    const result = signupSchema.safeParse({
      email: "test@example.com",
      password: "1234567",
    });

    expect(result.success).toBe(false);
  });

  it("rejects empty password", () => {
    const result = signupSchema.safeParse({
      email: "test@example.com",
      password: "",
    });

    expect(result.success).toBe(false);
  });
});
