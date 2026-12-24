import { useState } from "react";
import { useTranslations } from "next-intl";
import { deleteUser } from "@/features/employees/api/deleteUser";
export function useEmployeeDeletion(onDeleted: () => void) {
  const t = useTranslations("Employees");
  const [employeeId, setEmployeeId] = useState<string | null>(null);
  const [isDeleting, setDeleting] = useState(false);
  const [deleteError, setError] = useState<string | null>(null);
  function select(id: string | null) {
    if (!isDeleting) {
      setEmployeeId(id);
      setError(null);
    }
  }
  async function handleDeleteEmployee() {
    if (!employeeId || isDeleting) return;
    setDeleting(true);
    setError(null);
    try {
      await deleteUser(employeeId);
      setEmployeeId(null);
      onDeleted();
    } catch {
      setError(t("deleteError"));
    } finally {
      setDeleting(false);
    }
  }
  return {
    isDeleteDialogOpen: !!employeeId,
    isDeleting,
    deleteError,
    select,
    handleDeleteEmployee,
  };
}
