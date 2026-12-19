export interface StaffItem {
  id: string;
  name: string;
  _count: { users: number };
}
export interface StaffCatalogApi {
  load: () => Promise<StaffItem[]>;
  create: (data: { name: string }) => Promise<Pick<StaffItem, "id" | "name">>;
  update: (id: string, data: { name: string }) => Promise<Pick<StaffItem, "id" | "name">>;
  remove: (id: string) => Promise<void>;
}
export interface StaffCatalogProps {
  entity: "Position" | "Department";
  api: StaffCatalogApi;
}
export type StaffAction = { mode: "add" } | { mode: "edit" | "delete"; item: StaffItem };
export type SortOrder = "asc" | "desc";

export interface StaffMenu {
  anchor: HTMLElement;
  item: StaffItem;
}
