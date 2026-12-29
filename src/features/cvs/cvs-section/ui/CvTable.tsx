"use client";

import { useTranslations } from "next-intl";

import {
  Button,
  CircularProgress,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import MoreVertIcon from "@mui/icons-material/MoreVert";

import styles from "./cvsSection.module.css";

import type { CvSortField } from "../model/cvs.type";
import type { CvTableProps } from "./CvTable.type";

export function CvTable({
  filters,
  isLoading,
  error,
  canManage,
  handleOpenCv,
  handleOpenMenu,
}: CvTableProps) {
  const t = useTranslations("cvs");

  const sortButton = (field: CvSortField, label: string) => {
    const isActive = filters.state.sortField === field;

    return (
      <Button
        aria-pressed={isActive}
        onClick={() => filters.handlers.handleSort(field)}
        className={styles.sortButton}
        endIcon={
          isActive && (
            <ArrowUpwardIcon
              fontSize="inherit"
              aria-hidden="true"
              sx={{
                width: "var(--size-15)",
                height: "var(--size-15)",
                flexShrink: 0,
                color: "var(--color-text-primary)",
                transform: filters.state.sortDirection === "desc" ? "rotate(180deg)" : "none",
                transition: "transform 0.2s ease",
              }}
            />
          )
        }
      >
        {label}
      </Button>
    );
  };

  return (
    <Paper className={styles.tableContainer} elevation={0}>
      <Table className={styles.table}>
        <TableHead>
          <TableRow className={styles.tableHeadRow}>
            <TableCell className={styles.nameColumn}>{sortButton("name", t("name"))}</TableCell>

            <TableCell className={styles.educationColumn}>
              {sortButton("education", t("education"))}
            </TableCell>

            <TableCell className={styles.employeeColumn}>
              {sortButton("ownerName", t("employer"))}
            </TableCell>

            <TableCell className={styles.actionsColumn} />
          </TableRow>
        </TableHead>

        <TableBody>
          {isLoading ? (
            <TableRow>
              <TableCell colSpan={4} className={styles.emptyCell}>
                <CircularProgress size={24} />
              </TableCell>
            </TableRow>
          ) : error && filters.data.filteredCvs.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} className={styles.emptyCell}>
                {error}
              </TableCell>
            </TableRow>
          ) : (
            <>
              {filters.data.filteredCvs.map((cv) => (
                <TableRow
                  key={cv.id}
                  hover
                  className={styles.tableRow}
                  onClick={() => handleOpenCv(cv.id)}
                >
                  <TableCell className={styles.nameCell}>
                    <Typography className={styles.cvName}>{cv.name}</Typography>

                    {cv.description && (
                      <Typography className={styles.cvDescription}>{cv.description}</Typography>
                    )}
                  </TableCell>

                  <TableCell className={styles.educationCell}>{cv.education || "—"}</TableCell>

                  <TableCell className={styles.employeeCell}>{cv.ownerName}</TableCell>

                  <TableCell className={styles.actionsCell}>
                    {canManage(cv.ownerId) && (
                      <IconButton
                        onClick={(event) => handleOpenMenu(event, cv.id)}
                        className={styles.menuButton}
                        aria-label={t("actions")}
                      >
                        <MoreVertIcon />
                      </IconButton>
                    )}
                  </TableCell>
                </TableRow>
              ))}

              {filters.data.filteredCvs.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className={styles.emptyCell}>
                    {t("empty")}
                  </TableCell>
                </TableRow>
              )}
            </>
          )}
        </TableBody>
      </Table>
    </Paper>
  );
}
