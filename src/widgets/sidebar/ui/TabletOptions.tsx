"use client";
import { useState } from "react";
import { IconButton, Popover } from "@mui/material";
import ExpandLess from "@mui/icons-material/ExpandLess";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useAuthStore } from "@/features/auth/model/auth.store";
import { adminNavigationLinks, navigationLinks, primaryLinks } from "../config/navigation";
import styles from "./Sidebar.module.scss";

export default function TabletOptions() {
  const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null);
  const isAdmin = useAuthStore((state) => state.user?.role === "Admin");
  const links = isAdmin ? adminNavigationLinks : navigationLinks;
  const t = useTranslations();
  const close = () => setAnchor(null);
  const secondaryLinks = Object.entries(links).filter(([key]) => !primaryLinks.has(key));

  if (!secondaryLinks.length) return null;
  return (
    <>
      <IconButton
        className={styles.options}
        aria-label={t("Sidebar.expand")}
        aria-expanded={Boolean(anchor)}
        onClick={(event) => setAnchor(event.currentTarget)}
      >
        <ExpandLess />
      </IconButton>
      <Popover
        open={Boolean(anchor)}
        anchorEl={anchor}
        onClose={close}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        transformOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <div className={styles.preferences}>
          {secondaryLinks.map(([key, { path, icon: Icon }]) => (
            <Link key={key} href={path} onClick={close}>
              <Icon />
              {t("Navigation." + key)}
            </Link>
          ))}
        </div>
      </Popover>
    </>
  );
}
