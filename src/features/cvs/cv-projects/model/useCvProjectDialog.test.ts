import { act, renderHook } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { useCvProjectDialog } from "./useCvProjectDialog";

it("keeps the form open after an error and closes once after a successful retry", async () => {
  const initialValues = {
    projectId: "one",
    startDate: "01.03.2020",
    endDate: "",
    responsibilities: "Design",
  };
  const onSubmit = vi
    .fn()
    .mockRejectedValueOnce(new Error("offline"))
    .mockResolvedValueOnce(undefined);
  const onClose = vi.fn();
  const { result } = renderHook(() =>
    useCvProjectDialog({ initialValues, locale: "en", onClose, onSubmit }),
  );
  await act(result.current.handlers.handleSubmit);
  expect(onClose).not.toHaveBeenCalled();
  expect(result.current.form.values).toEqual(initialValues);
  expect(result.current.form.saveError).toBe("offline");
  await act(result.current.handlers.handleSubmit);
  expect(onSubmit).toHaveBeenLastCalledWith({ ...initialValues, startDate: "2020-03-01" });
  expect(onClose).toHaveBeenCalledOnce();
});
