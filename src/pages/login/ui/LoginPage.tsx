import { loginTexts } from "@/features/auth/model/auth-texts";
import { LoginForm } from "@/features/auth/login/ui/LoginForm";
import { AuthPageLayout } from "@/features/auth/ui/AuthPageLayout";

export default function LoginPage() {
  return (
    <AuthPageLayout activeTab="login" title={loginTexts.title} subtitle={loginTexts.subtitle}>
      <LoginForm />
    </AuthPageLayout>
  );
}
