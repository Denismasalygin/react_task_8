import { useEffect, useState } from "react";
import { getDepartments } from "@/features/employees/api/getDepartments";
import { getPositions } from "@/features/employees/api/getPositions";
import type { EmployeeRelation } from "@/features/employees/model/types/EmployeeRelation.types";

export default function useEmployeeFormOptions() {
  const [departments, setDepartments] = useState<EmployeeRelation[]>([]);
  const [positions, setPositions] = useState<EmployeeRelation[]>([]);

  const [isLoadingOptions, setIsLoadingOptions] = useState(true);
  const [hasOptionsError, setHasOptionsError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadOptions() {
      try {
        const [departmentsData, positionsData] = await Promise.all([
          getDepartments(controller.signal),
          getPositions(controller.signal),
        ]);

        setDepartments(departmentsData);
        setPositions(positionsData);
      } catch {
        if (controller.signal.aborted) return;

        setHasOptionsError(true);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoadingOptions(false);
        }
      }
    }

    void loadOptions();

    return () => {
      controller.abort();
    };
  }, []);

  return {
    departments,
    positions,
    isLoadingOptions,
    hasOptionsError,
  };
}
