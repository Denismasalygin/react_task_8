import { apiFetch } from "@/shared/lib/api";

export interface Position {
  id: string;
  name: string;
}

interface GetPositionsResponse {
  positions: Position[];
}

export async function getPositions(): Promise<Position[]> {
  const response = await apiFetch("/positions");

  if (!response.ok) {
    throw new Error("Failed to fetch positions");
  }

  const data: GetPositionsResponse = await response.json();

  return data.positions;
}
