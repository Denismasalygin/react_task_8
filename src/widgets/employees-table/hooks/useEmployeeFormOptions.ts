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
    let isMounted = true;

    async function loadOptions() {
      try {
        const [departmentsData, positionsData] = await Promise.all([
          getDepartments(),
          getPositions(),
        ]);

        if (!isMounted) return;

        setDepartments(departmentsData);
        setPositions(positionsData);
      } catch {
        if (isMounted) {
          setHasOptionsError(true);
        }
      } finally {
        if (isMounted) {
          setIsLoadingOptions(false);
        }
      }
    }

    void loadOptions();

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    departments,
    positions,
    isLoadingOptions,
    hasOptionsError,
  };
}
