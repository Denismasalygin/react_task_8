import { useMemo } from "react";
import { useTranslations } from "next-intl";

export default function useEmployeeFormTranslations() {
  const t = useTranslations("Employees.createForm");

  const labels = useMemo(
    () => ({
      email: t("email"),
      password: t("password"),
      firstName: t("firstName"),
      lastName: t("lastName"),
      department: t("department"),
      noDepartment: t("noDepartment"),
      position: t("position"),
      noPosition: t("noPosition"),
      role: t("role"),
      employeeRole: t("employeeRole"),
      adminRole: t("adminRole"),
    }),
    [t],
  );

  const validationMessages = useMemo(
    () => ({
      emailRequired: t("validation.emailRequired"),
      emailInvalid: t("validation.emailInvalid"),
      passwordMinLength: t("validation.passwordMinLength"),
      firstNameRequired: t("validation.firstNameRequired"),
      lastNameRequired: t("validation.lastNameRequired"),
    }),
    [t],
  );

  return { t, labels, validationMessages };
}
