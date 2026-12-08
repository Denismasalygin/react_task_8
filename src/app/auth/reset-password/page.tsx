import { Suspense } from "react";

import { AuthPageLayout } from "@/features/auth/ui/AuthPageLayout";
import { ResetPasswordForm } from "@/features/auth/forgot-password/ui/ResetPasswordForm";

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
