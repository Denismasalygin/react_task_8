import { useTranslations } from "next-intl";
import { EmployeeAction } from "../model/employee-action.enum";

export function useEmployeeDialogLabels(action?: EmployeeAction) {
  const t = useTranslations("Employees");

  let title;

  switch (action) {
    case EmployeeAction.Add:
      title = t("addEmployee");
      break;

    case EmployeeAction.Edit:
      title = t("edit");
      break;

    case EmployeeAction.Delete:
      title = t("delete");
      break;

    case EmployeeAction.View:
      title = t("viewDetails");
      break;

    default:
      title = "";
  }

  return {
    title,
    closeLabel: t("close"),
  };
}
