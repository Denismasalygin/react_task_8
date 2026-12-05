import Link from "next/link";
import { Typography } from "@mui/material";

import { AuthPageLayout } from "@/features/auth/ui/AuthPageLayout";
import { SignupForm } from "@/features/auth/signup/ui/SignupForm";
import { signupTexts } from "@/features/auth/model/auth-texts";

import styles from "./SignupPage.module.css";

export default function SignupPage() {
  return (
    <AuthPageLayout activeTab="signup" title={signupTexts.title} subtitle={signupTexts.subtitle}>
      <SignupForm />

      <Typography color="text.secondary" className={styles.bottomLink}>
        <Link href="/auth/login" className={styles.link}>
          {signupTexts.bottomLink}
        </Link>
      </Typography>
    </AuthPageLayout>
  );
}
