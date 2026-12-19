import { Link } from "@/i18n/navigation";
import { Typography } from "@mui/material";

import { AuthPageLayout } from "@/features/auth/ui/AuthPageLayout";
import { SignupForm } from "@/features/auth/signup/ui/SignupForm";
import { useAuthTexts } from "@/features/auth/model/auth-texts";

import styles from "./SignupPage.module.css";

export default function SignupPage() {
  const t = useAuthTexts();
  return (
    <AuthPageLayout
      activeTab="signup"
      title={t("signupTexts.title")}
      subtitle={t("signupTexts.subtitle")}
    >
      <SignupForm />

      <Typography color="text.secondary" className={styles.bottomLink}>
        <Link href="/auth/login" className={styles.link}>
          {t("signupTexts.bottomLink")}
        </Link>
      </Typography>
    </AuthPageLayout>
  );
}
