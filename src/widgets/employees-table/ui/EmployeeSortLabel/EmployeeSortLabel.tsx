"use client";

import { TableSortLabel } from "@mui/material";
import { SortOrder } from "@/features/employees/model/SortOrder.type";
import type { EmployeeSortLabelProps } from "../../model/EmployeeSortLabelProps.type";

export default function EmployeeSortLabel({
  label,
  field,
  sortBy,
  order,
  onSortClick,
}: EmployeeSortLabelProps) {
  return (
    <TableSortLabel
      active={sortBy === field}
      direction={sortBy === field ? order : SortOrder.Asc}
      data-sort-field={field}
      onClick={onSortClick}
    >
      {label}
    </TableSortLabel>
  );
}
