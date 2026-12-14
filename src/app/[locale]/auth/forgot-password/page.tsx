import { useTranslations } from "next-intl";

import { AuthPageLayout } from "@/features/auth/ui/AuthPageLayout";
import { ForgotPasswordForm } from "@/features/auth/forgot-password/ui/ForgotPasswordForm";

export default function ForgotPasswordPage() {
  const t = useTranslations("ForgotPassword");

  return (
    <AuthPageLayout showTabs={false} activeTab="login" title={t("title")} subtitle={t("subtitle")}>
      <ForgotPasswordForm />
    </AuthPageLayout>
  );
}
