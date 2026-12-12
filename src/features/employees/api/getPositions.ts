import { apiFetch } from "@/shared/lib/api";
import type { EmployeeRelation } from "../model/types/EmployeeRelation.types";
import { GetPositionsResponse } from "../model/types/GetPositionsResponse.types";

export async function getPositions(): Promise<EmployeeRelation[]> {
  const response = await apiFetch("/positions");

  if (!response.ok) {
    throw new Error("Failed to fetch positions");
  }

  const result: GetPositionsResponse = await response.json();

  return result.positions;
}
