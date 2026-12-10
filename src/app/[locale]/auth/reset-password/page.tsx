import { Suspense } from "react";
import { useTranslations } from "next-intl";

import { AuthPageLayout } from "@/features/auth/ui/AuthPageLayout";
import { ResetPasswordForm } from "@/features/auth/forgot-password/ui/ResetPasswordForm";

export default function ResetPasswordPage() {
  const t = useTranslations("ResetPassword");

  return (
    <AuthPageLayout showTabs={false} activeTab="login" title={t("title")} subtitle={t("subtitle")}>
      <Suspense fallback={<p>{t("loading")}</p>}>
        <ResetPasswordForm />
      </Suspense>
    </AuthPageLayout>
  );
}
