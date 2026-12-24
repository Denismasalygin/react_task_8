import { useEffect, useState, useMemo } from "react";
import { useLocale } from "next-intl";
import type { StaffCatalogApi, StaffItem, StaffAction, SortOrder } from "./StaffCatalog.type";

export function useStaffCatalog(api: StaffCatalogApi) {
  const [items, setItems] = useState<StaffItem[]>([]);
  const [isLoading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    api
      .load()
      .then((rows) => {
        if (active) setItems(rows);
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
  }, [api]);
  async function apply(action: StaffAction, name: string) {
    if (action.mode === "delete") {
      await api.remove(action.item.id);
      setItems((rows) => rows.filter((row) => row.id !== action.item.id));
    } else if (action.mode === "edit") {
      const updated = await api.update(action.item.id, { name });
      setItems((rows) =>
        rows.map((row) => (row.id === updated.id ? { ...row, name: updated.name } : row)),
      );
    } else {
      const created = await api.create({ name });
      setItems((rows) => [...rows, { ...created, _count: { users: 0 } }]);
    }
  }
  return { items, isLoading, failed, apply };
}

export function useStaffSearch(items: StaffItem[]) {
  const locale = useLocale();
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    const collator = new Intl.Collator(locale, { sensitivity: "base", numeric: true });
    return items
      .filter((item) => item.name.toLowerCase().includes(query))
      .sort((a, b) => collator.compare(a.name, b.name) * (sortOrder === "asc" ? 1 : -1));
  }, [items, search, sortOrder, locale]);
  const handleToggleSort = () => setSortOrder((order) => (order === "asc" ? "desc" : "asc"));
  return { filteredItems, search, setSearch, sortOrder, handleToggleSort };
}

export function useStaffDialog(apply: (action: StaffAction, name: string) => Promise<void>) {
  const [action, setAction] = useState<StaffAction | null>(null);
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<"saveError" | "deleteError" | null>(null);
  function open(next: StaffAction | null) {
    if (busy) return;
    setError(null);
    setName(next?.mode === "edit" ? next.item.name : "");
    setAction(next);
  }
  async function confirm() {
    if (!action || busy || (action.mode !== "delete" && !name.trim())) return;
    setBusy(true);
    setError(null);
    try {
      await apply(action, name.trim());
      setAction(null);
    } catch {
      setError(action.mode === "delete" ? "deleteError" : "saveError");
    } finally {
      setBusy(false);
    }
  }
  return { action, name, setName, busy, error, open, confirm };
}
