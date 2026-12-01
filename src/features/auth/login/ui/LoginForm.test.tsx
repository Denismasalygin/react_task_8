import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginForm } from "./LoginForm";
import { login } from "@/features/auth/api/login.api";
import { useAuthStore } from "@/features/auth/model/auth.store";
import { useRouter } from "next/navigation";

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

jest.mock("@/features/auth/api/auth.api", () => ({
  login: jest.fn(),
  AuthApiError: class AuthApiError extends Error {
    code: string;

    constructor(code: string) {
      super(code);
      this.code = code;
    }
  },
}));

jest.mock("@/features/auth/model/auth.store", () => ({
  useAuthStore: jest.fn(),
}));

const mockReplace = jest.fn();
const mockSetUser = jest.fn();

const mockUser = {
  id: "1",
  email: "test@example.com",
};

beforeEach(() => {
  jest.clearAllMocks();

  (useRouter as jest.Mock).mockReturnValue({
    replace: mockReplace,
  });

  (useAuthStore as unknown as jest.Mock).mockImplementation((selector) =>
    selector({
      setUser: mockSetUser,
      isAuthenticated: false,
      isAuthChecked: false,
    }),
  );
});

describe("LoginForm", () => {
  it("renders email, password and submit button", () => {
    render(<LoginForm />);

    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Пароль")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Войти" })).toBeInTheDocument();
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

    await user.click(screen.getByRole("button", { name: "Показать пароль" }));

    expect(passwordInput).toHaveAttribute("type", "text");

    await user.click(screen.getByRole("button", { name: "Скрыть пароль" }));

    expect(passwordInput).toHaveAttribute("type", "password");
  });

  it("logs in successfully and redirects to home page", async () => {
    const user = userEvent.setup();

    (login as jest.Mock).mockResolvedValue({
      user: mockUser,
    });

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

    const { AuthApiError } = jest.requireMock("@/features/auth/api/auth.api");

    (login as jest.Mock).mockRejectedValue(new AuthApiError("INVALID_CREDENTIALS"));

    render(<LoginForm />);

    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.type(screen.getByLabelText("Пароль"), "wrongpassword");

    await user.click(screen.getByRole("button", { name: "Войти" }));

    expect(await screen.findByText("Неверный email или пароль")).toBeInTheDocument();
  });

  it("shows error when user is not found", async () => {
    const user = userEvent.setup();

    const { AuthApiError } = jest.requireMock("@/features/auth/api/auth.api");

    (login as jest.Mock).mockRejectedValue(new AuthApiError("USER_NOT_FOUND"));

    render(<LoginForm />);

    await user.type(screen.getByLabelText("Email"), "unknown@example.com");
    await user.type(screen.getByLabelText("Пароль"), "password123");

    await user.click(screen.getByRole("button", { name: "Войти" }));

    expect(await screen.findByText("Пользователь с таким email не найден")).toBeInTheDocument();
  });
});
