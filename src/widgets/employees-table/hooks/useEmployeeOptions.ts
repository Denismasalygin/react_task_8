import { useEffect, useState } from "react";
import { getDepartments } from "@/features/employees/api/getDepartments";
import { getPositions } from "@/features/employees/api/getPositions";
import type { Department } from "@/features/employees/api/getDepartments.type";
import type { Position } from "@/features/employees/api/getPositions.type";
export function useEmployeeOptions() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [positions, setPositions] = useState<Position[]>([]);
  const [loadingOptions, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    Promise.all([getDepartments(), getPositions()])
      .then(([departments, positions]) => {
        if (!active) return;
        setDepartments(departments);
        setPositions(positions);
      })
      .catch(() => {
        if (active) setFailed(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);
  return { departments, positions, loadingOptions, failed };
}
