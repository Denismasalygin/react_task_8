import { apiFetch } from "@/shared/lib/api";

import type { CreatePositionData, Position, UpdatePositionData } from "../model/positions.type";

import type { PositionResponse, PositionsResponse } from "./positions.api.type";

async function handleResponse<T>(response: Response): Promise<T> {
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Position request failed");
  }

  return result as T;
}

export async function getPositionCatalog(): Promise<Position[]> {
  const response = await apiFetch("/reference/positions");
  const result = await handleResponse<PositionsResponse>(response);

  return result.positions;
}

export async function createPosition(data: CreatePositionData): Promise<Position> {
  const response = await apiFetch("/reference/positions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await handleResponse<PositionResponse>(response);

  return result.position;
}

export async function updatePosition(id: string, data: UpdatePositionData): Promise<Position> {
  const response = await apiFetch(`/reference/positions/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await handleResponse<PositionResponse>(response);

  return result.position;
}

export async function deletePosition(id: string): Promise<void> {
  const response = await apiFetch(`/reference/positions/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const result = await response.json();
    throw new Error(result.message || "Failed to delete position");
  }
}
