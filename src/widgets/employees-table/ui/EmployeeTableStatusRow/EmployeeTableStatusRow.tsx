import { Box, TableCell, TableRow } from "@mui/material";
import type { EmployeeTableStatusRowProps } from "../../model/EmployeeTableStatusRowProps.types";
import styles from "./EmployeeTableStatusRow.module.scss";
import { EMPLOYEE_TABLE_COLUMN_COUNT } from "../../model/constants";

export default function EmployeeTableStatusRow({ message, height }: EmployeeTableStatusRowProps) {
  return (
    <TableRow>
      <TableCell
        colSpan={EMPLOYEE_TABLE_COLUMN_COUNT}
        className={styles.statusCell}
        sx={{ height, padding: 0 }}
      >
        <Box className={styles.statusContent}>{message}</Box>
      </TableCell>
    </TableRow>
  );
}
