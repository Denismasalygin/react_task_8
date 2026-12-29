"use client";

import type { ProfilePageProps } from "./profilePage.type";

import SettingsOutlined from "@mui/icons-material/SettingsOutlined";
import { useTranslations } from "next-intl";
import {
  Alert,
  Box,
  Breadcrumbs,
  CircularProgress,
  IconButton,
  Link,
  SvgIcon,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";

import { ProfileEditForm } from "@/features/profile-edit/ui/profileEditForm";
import { useAuthStore } from "@/features/auth/model/auth.store";
import { SkillsSection } from "@/features/skills/ui/skillsSection";
import { CvsSection } from "@/features/cvs/cvs-section/ui/cvsSection";
import { LanguagesSection } from "@/features/languages/ui/languagesSection";
import { useProfileData } from "@/features/profile-edit/model/useProfileData";
import { EmployeeRole } from "@/features/employees/model/employee-role.enum";
import { Link as LocalizedLink } from "@/i18n/navigation";
import { APP_ROUTES } from "@/shared/constants/app-routes";

import styles from "./profilePage.module.css";

const tabs = ["profile", "skills", "languages", "cvs"] as const;

export default function ProfilePage({ userId, activeTab = "profile" }: ProfilePageProps) {
  const currentUser = useAuthStore((state) => state.user);
  const t = useTranslations("Profile");
  const settingsTitle = useTranslations("Settings")("title");

  const isEditable = currentUser?.id === userId || currentUser?.role === EmployeeRole.Admin;
  const profile = useProfileData(userId, isEditable);
  const { profileUser, isLoading, error } = profile.data;
  const employeeName = profileUser?.profile?.full_name || profileUser?.email || t("title");

  return (
    <Box className={styles.page}>
      <Box className={styles.header}>
        <Breadcrumbs
          className={styles.breadcrumbs}
          separator="›"
          sx={{
            minWidth: 0,
            "& .MuiBreadcrumbs-ol": { minWidth: 0 },
            "& .MuiBreadcrumbs-li:last-child": { minWidth: 0, maxWidth: "100%" },
          }}
        >
          <Link
            component={LocalizedLink}
            underline="hover"
            href={APP_ROUTES.employees}
            className={styles.breadcrumbLink}
          >
            {t("employees")}
          </Link>

          <Typography className={styles.breadcrumbCurrent}>
            <SvgIcon className={styles.employeeIcon} viewBox="0 0 24 24" sx={{ flexShrink: 0 }}>
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </SvgIcon>

            <Box
              component="span"
              title={employeeName}
              sx={{
                minWidth: 0,
                maxWidth: "24ch",
                overflow: "hidden",
                whiteSpace: "nowrap",
                textOverflow: "ellipsis",
              }}
            >
              {employeeName}
            </Box>
          </Typography>
        </Breadcrumbs>

        {currentUser?.id === userId && (
          <IconButton
            component={LocalizedLink}
            href={APP_ROUTES.settings}
            aria-label={settingsTitle}
            title={settingsTitle}
            size="small"
            sx={{ flexShrink: 0 }}
          >
            <SettingsOutlined fontSize="small" />
          </IconButton>
        )}
      </Box>

      {isLoading && <CircularProgress aria-label={t("loading")} />}

      {error && <Alert severity="error">{error}</Alert>}

      {profileUser && (
        <>
          <Tabs value={activeTab} className={styles.tabs} classes={{ indicator: styles.indicator }}>
            {tabs.map((tab) => (
              <Tab
                key={tab}
                value={tab}
                label={t(`tabs.${tab}`)}
                className={styles.tab}
                component={LocalizedLink}
                href={`/users/${encodeURIComponent(userId)}/${tab}`}
              />
            ))}
          </Tabs>

          {activeTab === "profile" && (
            <ProfileEditForm userId={userId} isEditable={isEditable} profile={profile} />
          )}

          {activeTab === "skills" && <SkillsSection userId={userId} isEditable={isEditable} />}

          {activeTab === "cvs" && <CvsSection key={userId} userId={userId} />}

          {activeTab === "languages" && (
            <LanguagesSection userId={userId} isEditable={isEditable} />
          )}
        </>
      )}
    </Box>
  );
}
