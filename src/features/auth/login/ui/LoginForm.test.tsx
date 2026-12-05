
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import { useRouter } from "next/navigation";

import { LoginForm } from "./LoginForm";
import { login } from "@/features/auth/api/login.api";
import { AuthApiError } from "@/features/auth/api/auth.errors";
import { useAuthStore } from "@/features/auth/model/auth.store";

import type { AuthState } from "@/features/auth/model/auth.store.types";
import type { User } from "@/entities/user/model/user.types";

vi.mock("next/navigation", () => ({
  useRouter: vi.fn(),
}));

vi.mock("@/features/auth/api/login.api", () => ({
  login: vi.fn(),
}));

vi.mock("@/features/auth/model/auth.store", () => ({
  useAuthStore: vi.fn(),
}));

const mockReplace = vi.fn();
const mockSetUser = vi.fn();

const mockUser: User = {
  id: "1",
  email: "test@example.com",
};

const mockAuthState: AuthState = {
  user: null,
  isAuthenticated: false,
  isAuthChecked: false,
  setUser: mockSetUser,
  logout: vi.fn(),
  setAuthChecked: vi.fn(),
};

beforeEach(() => {
  vi.clearAllMocks();

  vi.mocked(login).mockReset();

  vi.mocked(useRouter).mockReturnValue({
    replace: mockReplace,
  } as unknown as ReturnType<typeof useRouter>);

  vi.mocked(useAuthStore).mockImplementation(
      ((selector: (state: AuthState) => unknown) =>
          selector(mockAuthState)) as typeof useAuthStore,
  );
});

describe("LoginForm", () => {
  it("renders email, password and submit button", () => {
    render(<LoginForm />);

    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Пароль")).toBeInTheDocument();
    expect(
        screen.getByRole("button", { name: "Войти" }),
    ).toBeInTheDocument();
  });

  it("shows validation errors when submitting empty fields", async () => {
    const user = userEvent.setup();

    render(<LoginForm />);

    await user.click(screen.getByRole("button", { name: "Войти" }));

    expect(await screen.findByText("Введите email")).toBeInTheDocument();
    expect(screen.getByText("Введите пароль")).toBeInTheDocument();

    expect(login).not.toHaveBeenCalled();
  });

  it("shows and hides the password", async () => {
    const user = userEvent.setup();

    render(<LoginForm />);

    const passwordInput = screen.getByLabelText("Пароль");

    expect(passwordInput).toHaveAttribute("type", "password");

    await user.click(
        screen.getByRole("button", { name: "Показать пароль" }),
    );

    expect(passwordInput).toHaveAttribute("type", "text");

    await user.click(
        screen.getByRole("button", { name: "Скрыть пароль" }),
    );

    expect(passwordInput).toHaveAttribute("type", "password");
  });

  it("logs in successfully and redirects to home page", async () => {
    const user = userEvent.setup();

    vi.mocked(login).mockResolvedValue({
      user: mockUser,
    } as Awaited<ReturnType<typeof login>>);

    render(<LoginForm />);

    await user.type(screen.getByLabelText("Email"), "test@example.com");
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

    vi.mocked(login).mockRejectedValue(
        new AuthApiError("INVALID_CREDENTIALS"),
    );

    render(<LoginForm />);

    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.type(screen.getByLabelText("Пароль"), "wrongpassword");

    await user.click(screen.getByRole("button", { name: "Войти" }));

    expect(
        await screen.findByText("Неверный email или пароль"),
    ).toBeInTheDocument();
  });

  it("shows error when user is not found", async () => {
    const user = userEvent.setup();

    vi.mocked(login).mockRejectedValue(
        new AuthApiError("USER_NOT_FOUND"),
    );

    render(<LoginForm />);

    await user.type(
        screen.getByLabelText("Email"),
        "unknown@example.com",
    );
    await user.type(screen.getByLabelText("Пароль"), "password123");

    await user.click(screen.getByRole("button", { name: "Войти" }));

    expect(
        await screen.findByText("Пользователь с таким email не найден"),
    ).toBeInTheDocument();
  });
});
