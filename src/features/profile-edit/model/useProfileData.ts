import { useCallback, useEffect, useState } from "react";

import { getDepartments } from "@/features/employees/api/getDepartments";
import { getPositions } from "@/features/employees/api/getPositions";
import { getUserById } from "@/features/employees/api/getUserById";
import type { EmployeeProfile } from "@/features/employees/api/getUserById.type";
import type { Department } from "@/features/employees/api/getDepartments.type";
import type { Position } from "@/features/employees/api/getPositions.type";

export function useProfileData(userId: string) {
  const [profileUser, setProfileUser] = useState<EmployeeProfile | null>(null);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [positions, setPositions] = useState<Position[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProfile = useCallback(async () => {
    const data = await getUserById(userId);
    setProfileUser(data);
  }, [userId]);

  useEffect(() => {
    let isActive = true;

    const load = async () => {
      try {
        const [userData, departmentsData, positionsData] = await Promise.all([
          getUserById(userId),
          getDepartments(),
          getPositions(),
        ]);

        if (!isActive) return;

        setProfileUser(userData);
        setDepartments(departmentsData);
        setPositions(positionsData);
      } catch (error) {
        console.error("Failed to load employee profile:", error);

        if (isActive) {
          setError("Failed to load employee profile");
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    void load();

    return () => {
      isActive = false;
    };
  }, [userId]);

  return {
    data: { profileUser, departments, positions, isLoading, error },
    handlers: { loadProfile, setProfileUser },
  };
}
