"use client";
import { StaffCatalog } from "@/shared/ui/StaffCatalog/StaffCatalog";
import {
  getPositionCatalog,
  createPosition,
  updatePosition,
  deletePosition,
} from "../api/positions.api";
const api = {
  load: getPositionCatalog,
  create: createPosition,
  update: updatePosition,
  remove: deletePosition,
};
export function PositionCatalogSection() {
  return <StaffCatalog entity="Position" api={api} />;
}
