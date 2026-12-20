import { useTranslations } from "next-intl";
import { Typography } from "@mui/material";

import { Link } from "@/i18n/navigation";
import { AuthPageLayout } from "@/features/auth/ui/AuthPageLayout";
import { SignupForm } from "@/features/auth/signup/ui/SignupForm";

import styles from "./SignupPage.module.css";

export default function SignupPage() {
  const t = useTranslations("Signup");

  return (
    <AuthPageLayout activeTab="signup" title={t("title")} subtitle={t("subtitle")}>
      <SignupForm />

      <Typography color="text.secondary" className={styles.bottomLink}>
        <Link href="/auth/login" className={styles.link}>
          {t("bottomLink")}
        </Link>
      </Typography>
    </AuthPageLayout>
  );
}
