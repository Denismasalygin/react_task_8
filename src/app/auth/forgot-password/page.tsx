import { ForgotPasswordForm } from "@/features/auth/forgot-password/ui/ForgotPasswordForm";
import { AuthPageLayout } from "@/features/auth/ui/AuthPageLayout";

export default function ForgotPasswordPage() {
  return (
    <AuthPageLayout
      showTabs={false}
      activeTab="login"
      title="Восстановление пароля"
      subtitle="Укажите email, связанный с вашей учётной записью"
    >
      <ForgotPasswordForm />
    </AuthPageLayout>
  );
}
