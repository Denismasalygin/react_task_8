import type { UseEmployeesDataParams } from "./useEmployeesData.type";
import { useCallback, useEffect, useState } from "react";
import type { User } from "@/entities/user/model/user.type";
import { getUsers } from "@/features/employees/api/getUsers";

export function useEmployeesData({ search }: UseEmployeesDataParams) {
  const [employees, setEmployees] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const loadEmployees = async () => {
      setLoading(true);
      setError(null);

      try {
        const users = await getUsers({ search });

        if (!cancelled) {
          setEmployees(users);
        }
      } catch {
        if (!cancelled) {
          setError("Не удалось загрузить список сотрудников");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void loadEmployees();

    return () => {
      cancelled = true;
    };
  }, [search, reloadKey]);

  const handleRetry = useCallback(() => {
    setReloadKey((current) => current + 1);
  }, []);

  return {
    employees,
    loading,
    error,
    handleRetry,
  };
}
