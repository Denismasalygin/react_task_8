"use client";
import type { ProfilePageProps } from "./profilePage.type";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Box, Breadcrumbs, Link, Tab, Tabs, Typography, SvgIcon } from "@mui/material";

import { ProfileEditForm } from "@/features/profile-edit/ui/profileEditForm";
import { useAuthStore } from "@/features/auth/model/auth.store";
import { SkillsSection } from "@/features/skills/ui/skillsSection";
import { LanguagesSection } from "@/features/languages/ui/languagesSection";
import { getUserById } from "@/features/employees/api/getUserById";

import styles from "./profilePage.module.css";

export default function ProfilePage({ userId }: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState(0);
  const [employeeName, setEmployeeName] = useState("");

  const currentUser = useAuthStore((state) => state.user);
  const t = useTranslations("Profile");

  const isEditable = currentUser?.id === userId || currentUser?.role === "Admin";

  useEffect(() => {
    let isMounted = true;

    const loadEmployee = async () => {
      try {
        const employee = await getUserById(userId);

        if (!isMounted) return;

        const firstName = employee.profile?.first_name ?? "";
        const lastName = employee.profile?.last_name ?? "";

        setEmployeeName([firstName, lastName].filter(Boolean).join(" "));
      } catch (error) {
        console.error("Failed to load employee name:", error);
      }
    };

    void loadEmployee();

    return () => {
      isMounted = false;
    };
  }, [userId]);

  return (
    <Box className={styles.page}>
      <Breadcrumbs className={styles.breadcrumbs} separator="›">
        <Link underline="hover" href="/employees" className={styles.breadcrumbLink}>
          {t("employees")}
        </Link>

        <Typography className={styles.breadcrumbCurrent}>
          <SvgIcon className={styles.employeeIcon} viewBox="0 0 24 24">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
          </SvgIcon>
          {employeeName || "..."}
        </Typography>
      </Breadcrumbs>

      <Tabs
        value={activeTab}
        onChange={(_, newValue: number) => setActiveTab(newValue)}
        className={styles.tabs}
        classes={{ indicator: styles.indicator }}
      >
        <Tab label={t("tabs.profile")} className={styles.tab} />
        <Tab label={t("tabs.skills")} className={styles.tab} />
        <Tab label={t("tabs.languages")} className={styles.tab} />
      </Tabs>

      {activeTab === 0 && <ProfileEditForm userId={userId} isEditable={isEditable} />}

      {activeTab === 1 && <SkillsSection userId={userId} isEditable={isEditable} />}

      {activeTab === 2 && <LanguagesSection userId={userId} isEditable={isEditable} />}
    </Box>
  );
}
