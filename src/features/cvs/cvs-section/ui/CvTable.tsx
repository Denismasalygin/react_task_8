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

import MoreVertIcon from "@mui/icons-material/MoreVert";

import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

import styles from "./cvsSection.module.css";

import type { CvTableProps } from "./CvTable.type";
export function CvTable({ filters, isLoading, error, handleOpenCv, handleOpenMenu }: CvTableProps) {
  const t = useTranslations("cvs");
  return (
    <Paper className={styles.tableContainer} elevation={0}>
      <Table className={styles.table}>
        <TableHead>
          <TableRow className={styles.tableHeadRow}>
            <TableCell className={styles.nameColumn}>
              <Button
                onClick={() => filters.handlers.handleSort("name")}
                className={styles.sortButton}
                endIcon={
                  filters.state.sortDirection === "asc" ? (
                    <KeyboardArrowUpIcon />
                  ) : (
                    <KeyboardArrowDownIcon />
                  )
                }
              >
                {t("name")}
              </Button>
            </TableCell>

            <TableCell className={styles.educationColumn}>{t("education")}</TableCell>

            <TableCell className={styles.employeeColumn}>{t("employer")}</TableCell>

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

                  <TableCell className={styles.employeeCell}>{cv.employeeEmail}</TableCell>

                  <TableCell className={styles.actionsCell}>
                    <IconButton
                      onClick={(event) => handleOpenMenu(event, cv.id)}
                      className={styles.menuButton}
                      aria-label={t("actions")}
                    >
                      <MoreVertIcon />
                    </IconButton>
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
