import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useRouter } from "next/navigation";

import { signup } from "@/features/auth/api/signup.api";
import { useAuthStore } from "@/features/auth/model/auth.store";

import { SignupForm } from "./SignupForm";

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

jest.mock("@/features/auth/api/signup.api", () => ({
  signup: jest.fn(),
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

describe("SignupForm", () => {
  it("renders email, password and submit button", () => {
    render(<SignupForm />);

    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Пароль")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Зарегистрироваться" })).toBeInTheDocument();
  });

  it("shows validation errors when submitting empty fields", async () => {
    const user = userEvent.setup();

    render(<SignupForm />);

    await user.click(screen.getByRole("button", { name: "Зарегистрироваться" }));

    expect(await screen.findByText("Введите email")).toBeInTheDocument();
    expect(screen.getByText("Введите пароль")).toBeInTheDocument();

    expect(signup).not.toHaveBeenCalled();
  });

  it("rejects password shorter than 8 characters", async () => {
    const user = userEvent.setup();

    render(<SignupForm />);

    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.type(screen.getByLabelText("Пароль"), "1234567");

    await user.click(screen.getByRole("button", { name: "Зарегистрироваться" }));

    expect(
      await screen.findByText("Пароль должен содержать минимум 8 символов"),
    ).toBeInTheDocument();

    expect(signup).not.toHaveBeenCalled();
  });

  it("shows and hides the password", async () => {
    const user = userEvent.setup();

    render(<SignupForm />);

    const passwordInput = screen.getByLabelText("Пароль");

    expect(passwordInput).toHaveAttribute("type", "password");

    await user.click(screen.getByRole("button", { name: "Показать пароль" }));

    expect(passwordInput).toHaveAttribute("type", "text");

    await user.click(screen.getByRole("button", { name: "Скрыть пароль" }));

    expect(passwordInput).toHaveAttribute("type", "password");
  });

  it("registers successfully and redirects to home page", async () => {
    const user = userEvent.setup();

    (signup as jest.Mock).mockResolvedValue({
      user: mockUser,
    });

    render(<SignupForm />);

    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.type(screen.getByLabelText("Пароль"), "password123");

    await user.click(screen.getByRole("button", { name: "Зарегистрироваться" }));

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

    const { AuthApiError } = jest.requireMock("@/features/auth/api/auth.api");

    (signup as jest.Mock).mockRejectedValue(new AuthApiError("EMAIL_ALREADY_USED"));

    render(<SignupForm />);

    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.type(screen.getByLabelText("Пароль"), "password123");

    await user.click(screen.getByRole("button", { name: "Зарегистрироваться" }));

    expect(await screen.findByText("Этот email уже используется")).toBeInTheDocument();
  });
});
