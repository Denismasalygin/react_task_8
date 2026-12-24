import { apiFetch } from "@/shared/lib/api";
import type { EmployeeRelation } from "../model/types/EmployeeRelation.types";
import type { GetPositionsResponse } from "../model/types/GetPositionsResponse.types";

export async function getPositions(signal?: AbortSignal): Promise<EmployeeRelation[]> {
  const response = await apiFetch("/reference/positions", { signal });

  if (!response.ok) {
    throw new Error("Failed to fetch positions");
  }

  const result: GetPositionsResponse = await response.json();

  return result.positions;
}
