import { NextIntlClientProvider } from "next-intl";
import messages from "../../../../../messages/ru.json";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi, type Mock } from "vitest";

import { login } from "@/features/auth/api/login.api";
import { AuthApiError } from "@/features/auth/api/auth.errors";
import { useAuthStore } from "@/features/auth/model/auth.store";
import { useRouter } from "@/i18n/navigation";

import { LoginForm } from "./LoginForm";

vi.mock("@/i18n/navigation", () => ({
  useRouter: vi.fn(),
  Link: "a",
}));

vi.mock("@/features/auth/api/login.api", () => ({
  login: vi.fn(),
}));

vi.mock("@/features/auth/model/auth.store", () => ({
  useAuthStore: vi.fn(),
}));

const mockReplace = vi.fn();
const mockSetUser = vi.fn();

const mockUser = {
  id: "1",
  email: "test@example.com",
};

beforeEach(() => {
  vi.clearAllMocks();

  (useRouter as unknown as Mock).mockReturnValue({
    replace: mockReplace,
  });

  (useAuthStore as unknown as Mock).mockImplementation((selector) =>
    selector({
      setUser: mockSetUser,
      isAuthenticated: false,
      isAuthChecked: false,
    }),
  );
});

describe("LoginForm", () => {
  it("renders email, password and submit button", () => {
    render(
      <NextIntlClientProvider locale="ru" messages={messages}>
        <LoginForm />
      </NextIntlClientProvider>,
    );

    expect(screen.getByLabelText("Электронная почта")).toBeInTheDocument();
    expect(screen.getByLabelText("Пароль")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Войти" })).toBeInTheDocument();
  });

  it("shows validation errors when submitting empty fields", async () => {
    const user = userEvent.setup();

    render(
      <NextIntlClientProvider locale="ru" messages={messages}>
        <LoginForm />
      </NextIntlClientProvider>,
    );

    await user.click(screen.getByRole("button", { name: "Войти" }));

    expect(await screen.findByText("Введите email")).toBeInTheDocument();
    expect(screen.getByText("Введите пароль")).toBeInTheDocument();

    expect(login).not.toHaveBeenCalled();
  });

  it("shows and hides the password", async () => {
    const user = userEvent.setup();

    render(
      <NextIntlClientProvider locale="ru" messages={messages}>
        <LoginForm />
      </NextIntlClientProvider>,
    );

    const passwordInput = screen.getByLabelText("Пароль");

    expect(passwordInput).toHaveAttribute("type", "password");

    await user.click(screen.getByRole("button", { name: "Показать пароль" }));

    expect(passwordInput).toHaveAttribute("type", "text");

    await user.click(screen.getByRole("button", { name: "Скрыть пароль" }));

    expect(passwordInput).toHaveAttribute("type", "password");
  });

  it("logs in successfully and redirects to home page", async () => {
    const user = userEvent.setup();

    (login as unknown as Mock).mockResolvedValue({
      user: mockUser,
    });

    render(
      <NextIntlClientProvider locale="ru" messages={messages}>
        <LoginForm />
      </NextIntlClientProvider>,
    );

    await user.type(screen.getByLabelText("Электронная почта"), "test@example.com");
    await user.type(screen.getByLabelText("Пароль"), "password123");

    await user.click(screen.getByRole("button", { name: "Войти" }));

    await waitFor(() => {
      expect(login).toHaveBeenCalledWith({
        email: "test@example.com",
        password: "password123",
      });

      expect(mockSetUser).toHaveBeenCalledWith(mockUser);
      expect(mockReplace).toHaveBeenCalledWith("/");
    });
  });

  it("shows error when credentials are invalid", async () => {
    const user = userEvent.setup();

    (login as unknown as Mock).mockRejectedValue(new AuthApiError("INVALID_CREDENTIALS"));

    render(
      <NextIntlClientProvider locale="ru" messages={messages}>
        <LoginForm />
      </NextIntlClientProvider>,
    );

    await user.type(screen.getByLabelText("Электронная почта"), "test@example.com");
    await user.type(screen.getByLabelText("Пароль"), "wrongpassword");

    await user.click(screen.getByRole("button", { name: "Войти" }));

    expect(await screen.findByText("Неверный email или пароль")).toBeInTheDocument();
  });

  it("shows error when user is not found", async () => {
    const user = userEvent.setup();

    (login as unknown as Mock).mockRejectedValue(new AuthApiError("USER_NOT_FOUND"));

    render(
      <NextIntlClientProvider locale="ru" messages={messages}>
        <LoginForm />
      </NextIntlClientProvider>,
    );

    await user.type(screen.getByLabelText("Электронная почта"), "unknown@example.com");
    await user.type(screen.getByLabelText("Пароль"), "password123");

    await user.click(screen.getByRole("button", { name: "Войти" }));

    expect(await screen.findByText("Пользователь с таким email не найден")).toBeInTheDocument();
  });
});
