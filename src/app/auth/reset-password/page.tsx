import { Suspense } from "react";

import { ResetPasswordForm } from "@/features/auth/forgot-password/ui/ResetPasswordForm";
import { AuthPageLayout } from "@/features/auth/ui/AuthPageLayout";

export default function ResetPasswordPage() {
  return (
    <AuthPageLayout
      showTabs={false}
      activeTab="login"
      title="Новый пароль"
      subtitle="Придумайте новый пароль для своей учётной записи"
    >
      <Suspense fallback={<p>Загрузка...</p>}>
        <ResetPasswordForm />
      </Suspense>
    </AuthPageLayout>
  );
}
