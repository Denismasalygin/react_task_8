import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useProfileEdit } from "./useProfileEdit";

describe("useProfileEdit", () => {
  it("initializes profile fields with default values", () => {
    const { result } = renderHook(() => useProfileEdit());

    expect(result.current.firstName).toBe("Konstantin");
    expect(result.current.lastName).toBe("Melnikov");
    expect(result.current.department).toBe("Engineering");
    expect(result.current.position).toBe("Frontend Developer");
    expect(result.current.avatar).toBeNull();
    expect(result.current.avatarError).toBe("");
  });

  it("updates profile fields", () => {
    const { result } = renderHook(() => useProfileEdit());

    act(() => {
      result.current.setFirstName("Alex");
      result.current.setLastName("Smith");
      result.current.setDepartment("Design");
      result.current.setPosition("UI/UX Designer");
    });

    expect(result.current.firstName).toBe("Alex");
    expect(result.current.lastName).toBe("Smith");
    expect(result.current.department).toBe("Design");
    expect(result.current.position).toBe("UI/UX Designer");
  });

  it("rejects unsupported avatar formats", () => {
    const { result } = renderHook(() => useProfileEdit());

    const event = {
      target: {
        files: [new File(["test"], "avatar.svg", { type: "image/svg+xml" })],
        value: "avatar.svg",
      },
    } as unknown as React.ChangeEvent<HTMLInputElement>;

    act(() => {
      result.current.handleAvatarChange(event);
    });

    expect(result.current.avatarError).toBe("Only PNG, JPEG and GIF images are allowed.");
    expect(result.current.avatar).toBeNull();
    expect(event.target.value).toBe("");
  });

  it("rejects avatars larger than 500 KB", () => {
    const { result } = renderHook(() => useProfileEdit());

    const event = {
      target: {
        files: [
          new File(["x".repeat(500 * 1024 + 1)], "avatar.png", {
            type: "image/png",
          }),
        ],
        value: "avatar.png",
      },
    } as unknown as React.ChangeEvent<HTMLInputElement>;

    act(() => {
      result.current.handleAvatarChange(event);
    });

    expect(result.current.avatarError).toBe("Image size must not exceed 500 KB.");
    expect(result.current.avatar).toBeNull();
  });

  it("accepts a valid avatar", () => {
    const { result } = renderHook(() => useProfileEdit());
    const createObjectURL = vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:avatar");

    const event = {
      target: {
        files: [new File(["test"], "avatar.png", { type: "image/png" })],
        value: "avatar.png",
      },
    } as unknown as React.ChangeEvent<HTMLInputElement>;

    act(() => {
      result.current.handleAvatarChange(event);
    });

    expect(result.current.avatar).toBe("blob:avatar");
    expect(result.current.avatarError).toBe("");

    createObjectURL.mockRestore();
  });
});
