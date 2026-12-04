"use client";

import { useState } from "react";
import { Box, Breadcrumbs, Link, Tab, Tabs, Typography } from "@mui/material";
import { ProfileEditForm } from "@/features/profile-edit/ui/profileEditForm";
import { useAuthStore } from "@/features/auth/model/auth.store";
import { SkillsSection } from "@/features/skills/ui/skillsSection";
import { LanguagesSection } from "@/features/languages/ui/languagesSection";
import styles from "./profilePage.module.css";

interface ProfilePageProps {
  userId: string;
}

export default function ProfilePage({ userId }: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState(0);
  const user = useAuthStore((state) => state.user);

  const isEditable = user?.id === userId || user?.role === "Admin";

  return (
    <Box className={styles.page}>
      <Breadcrumbs className={styles.breadcrumbs}>
        <Link underline="hover" color="inherit" href="/employees">
          Employees
        </Link>

        <Typography color="text.primary">Konstantin Melnikov</Typography>
      </Breadcrumbs>

      <Tabs
        value={activeTab}
        onChange={(_, newValue) => setActiveTab(newValue)}
        className={styles.tabs}
        slotProps={{
          indicator: {
            className: styles.indicator,
          },
        }}
      >
        <Tab label="Profile" className={styles.tab} />
        <Tab label="Skills" className={styles.tab} />
        <Tab label="Languages" className={styles.tab} />
      </Tabs>

      {activeTab === 0 && <ProfileEditForm isEditable={isEditable} />}

      {activeTab === 1 && <SkillsSection isEditable={isEditable} />}

      {activeTab === 2 && <LanguagesSection isEditable={isEditable} />}
    </Box>
  );
}
