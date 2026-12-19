import { useAuthTexts } from "@/features/auth/model/auth-texts";
import { LoginForm } from "@/features/auth/login/ui/LoginForm";
import { AuthPageLayout } from "@/features/auth/ui/AuthPageLayout";

export default function LoginPage() {
  const t = useAuthTexts();
  return (
    <AuthPageLayout
      activeTab="login"
      title={t("loginTexts.title")}
      subtitle={t("loginTexts.subtitle")}
    >
      <LoginForm />
    </AuthPageLayout>
  );
}
