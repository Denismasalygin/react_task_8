import { NextIntlClientProvider } from "next-intl";
import messages from "../../../../../messages/ru.json";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi, type Mock } from "vitest";

import { useRouter } from "@/i18n/navigation";
import { signup } from "@/features/auth/api/signup.api";
import { AuthApiError } from "@/features/auth/api/auth.errors";
import { useAuthStore } from "@/features/auth/model/auth.store";

import { SignupForm } from "./SignupForm";

vi.mock("@/i18n/navigation", () => ({
  useRouter: vi.fn(),
  Link: "a",
}));

vi.mock("@/features/auth/api/signup.api", () => ({
  signup: vi.fn(),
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

describe("SignupForm", () => {
  it("renders email, password and submit button", () => {
    render(
      <NextIntlClientProvider locale="ru" messages={messages}>
        <SignupForm />
      </NextIntlClientProvider>,
    );

    expect(screen.getByLabelText("Почта")).toBeInTheDocument();
    expect(screen.getByLabelText("Пароль")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Создать аккаунт" })).toBeInTheDocument();
  });

  it("shows validation errors when submitting empty fields", async () => {
    const user = userEvent.setup();

    render(
      <NextIntlClientProvider locale="ru" messages={messages}>
        <SignupForm />
      </NextIntlClientProvider>,
    );

    await user.click(screen.getByRole("button", { name: "Создать аккаунт" }));

    expect(await screen.findByText("Введите email")).toBeInTheDocument();
    expect(screen.getByText("Введите пароль")).toBeInTheDocument();

    expect(signup).not.toHaveBeenCalled();
  });

  it("rejects password shorter than 8 characters", async () => {
    const user = userEvent.setup();

    render(
      <NextIntlClientProvider locale="ru" messages={messages}>
        <SignupForm />
      </NextIntlClientProvider>,
    );

    await user.type(screen.getByLabelText("Почта"), "test@example.com");
    await user.type(screen.getByLabelText("Пароль"), "1234567");

    await user.click(screen.getByRole("button", { name: "Создать аккаунт" }));

    expect(
      await screen.findByText("Пароль должен содержать минимум 8 символов"),
    ).toBeInTheDocument();

    expect(signup).not.toHaveBeenCalled();
  });

  it("shows and hides the password", async () => {
    const user = userEvent.setup();

    render(
      <NextIntlClientProvider locale="ru" messages={messages}>
        <SignupForm />
      </NextIntlClientProvider>,
    );

    const passwordInput = screen.getByLabelText("Пароль");

    expect(passwordInput).toHaveAttribute("type", "password");

    await user.click(screen.getByRole("button", { name: "Показать пароль" }));

    expect(passwordInput).toHaveAttribute("type", "text");

    await user.click(screen.getByRole("button", { name: "Скрыть пароль" }));

    expect(passwordInput).toHaveAttribute("type", "password");
  });

  it("registers successfully and redirects to home page", async () => {
    const user = userEvent.setup();

    (signup as unknown as Mock).mockResolvedValue({
      user: mockUser,
    });

    render(
      <NextIntlClientProvider locale="ru" messages={messages}>
        <SignupForm />
      </NextIntlClientProvider>,
    );

    await user.type(screen.getByLabelText("Почта"), "test@example.com");
    await user.type(screen.getByLabelText("Пароль"), "password123");

    await user.click(screen.getByRole("button", { name: "Создать аккаунт" }));

    await waitFor(() => {
      expect(signup).toHaveBeenCalledWith({
        email: "test@example.com",
        password: "password123",
      });

      expect(mockSetUser).toHaveBeenCalledWith(mockUser);
      expect(mockReplace).toHaveBeenCalledWith("/");
    });
  });

  it("shows error when email is already used", async () => {
    const user = userEvent.setup();

    (signup as unknown as Mock).mockRejectedValue(new AuthApiError("EMAIL_ALREADY_USED"));

    render(
      <NextIntlClientProvider locale="ru" messages={messages}>
        <SignupForm />
      </NextIntlClientProvider>,
    );

    await user.type(screen.getByLabelText("Почта"), "test@example.com");
    await user.type(screen.getByLabelText("Пароль"), "password123");

    await user.click(screen.getByRole("button", { name: "Создать аккаунт" }));

    expect(await screen.findByText("Этот email уже используется")).toBeInTheDocument();
  });
});
