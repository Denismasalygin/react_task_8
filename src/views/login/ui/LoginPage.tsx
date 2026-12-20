import { useTranslations } from "next-intl";

import { LoginForm } from "@/features/auth/login/ui/LoginForm";
import { AuthPageLayout } from "@/features/auth/ui/AuthPageLayout";

export default function LoginPage() {
  const t = useTranslations("Login");

  return (
    <AuthPageLayout activeTab="login" title={t("title")} subtitle={t("subtitle")}>
      <LoginForm />
    </AuthPageLayout>
  );
}
