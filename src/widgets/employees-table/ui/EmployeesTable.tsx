"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

import {
    Alert,
    Avatar,
    Box,
    Button,
    CircularProgress,
    IconButton,
    InputAdornment,
    Menu,
    MenuItem,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TablePagination,
    TableRow,
    TableSortLabel,
    TextField,
    Tooltip,
} from "@mui/material";

import {
    Add,
    ChevronRight,
    DeleteOutlined,
    EditOutlined,
    MoreVert,
    Search,
} from "@mui/icons-material";

import { useAuthStore } from "@/features/auth/model/auth.store";
import { getEmployees } from "@/features/employees/api/employees.api";

import { EmployeeSortField } from "@/features/employees/model/employee-sort-field.enum";

import type { Employee } from "@/features/employees/model/types/employee.types";
import type {
    GetEmployeesResponse,
    SortOrder,
} from "@/features/employees/model/types/employees-query.types";

import type { EmployeesTableProps } from "../model/EmployeesTableProps.types";

import styles from "./EmployeesTable.module.scss";

const DEFAULT_PAGE = 0;
const DEFAULT_ROWS_PER_PAGE = 10;
const SEARCH_DEBOUNCE_DELAY = 350;

export default function EmployeesTable({
                                           onAddEmployee,
                                           onEditEmployee,
                                           onDeleteEmployee,
                                           onViewEmployee,
                                       }: EmployeesTableProps) {
    const t = useTranslations("Employees");

    const user = useAuthStore((state) => state.user);

    const isAdmin = user?.role === "Admin";

    const [employees, setEmployees] = useState<Employee[]>([]);
    const [pagination, setPagination] =
        useState<GetEmployeesResponse["pagination"]>({
            page: 1,
            limit: DEFAULT_ROWS_PER_PAGE,
            total: 0,
            totalPages: 0,
        });

    const [searchInput, setSearchInput] = useState("");
    const [search, setSearch] = useState("");

    const [page, setPage] = useState(DEFAULT_PAGE);
    const [rowsPerPage, setRowsPerPage] = useState(DEFAULT_ROWS_PER_PAGE);

    const [sortBy, setSortBy] = useState<EmployeeSortField>(
        EmployeeSortField.FirstName,
    );
    const [order, setOrder] = useState<SortOrder>("asc");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [reloadKey, setReloadKey] = useState(0);

    const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
    const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
        null,
    );

    // Debounce поиска
    useEffect(() => {
        const timeout = window.setTimeout(() => {
            setSearch(searchInput.trim());
        }, SEARCH_DEBOUNCE_DELAY);

        return () => window.clearTimeout(timeout);
    }, [searchInput]);

    // Загрузка сотрудников
    useEffect(() => {
        let isActive = true;

        const loadEmployees = async () => {
            setLoading(true);
            setError(false);

            try {
                const result = await getEmployees({
                    search,
                    sortBy,
                    order,
                    page: page + 1,
                    limit: rowsPerPage,
                });

                if (!isActive) return;

                setEmployees(result.users);
                setPagination(result.pagination);

                const lastPage = Math.max(result.pagination.totalPages - 1, 0);

                if (page > lastPage) {
                    setPage(lastPage);
                }
            } catch {
                if (isActive) {
                    setError(true);
                    setEmployees([]);
                }
            } finally {
                if (isActive) {
                    setLoading(false);
                }
            }
        };

        void loadEmployees();

        return () => {
            isActive = false;
        };
    }, [search, sortBy, order, page, rowsPerPage, reloadKey]);

    const handleSearchChange = (value: string) => {
        setSearchInput(value);
        setPage(DEFAULT_PAGE);
    };

    const handleSort = (field: EmployeeSortField) => {
        const isSameField = sortBy === field;

        setOrder(isSameField && order === "asc" ? "desc" : "asc");

        if (!isSameField) {
            setOrder("asc");
        }

        setSortBy(field);
        setPage(DEFAULT_PAGE);
    };

    const handlePageChange = (_event: unknown, newPage: number) => {
        setPage(newPage);
    };

    const handleRowsPerPageChange = (
        event: React.ChangeEvent<HTMLInputElement>,
    ) => {
        setRowsPerPage(Number(event.target.value));
        setPage(DEFAULT_PAGE);
    };

    const handleOpenMenu = (
        event: React.MouseEvent<HTMLElement>,
        employee: Employee,
    ) => {
        setMenuAnchor(event.currentTarget);
        setSelectedEmployee(employee);
    };

    const handleCloseMenu = () => {
        setMenuAnchor(null);
    };

    const handleEdit = () => {
        if (!selectedEmployee) return;

        onEditEmployee(selectedEmployee);
        handleCloseMenu();
    };

    const handleDelete = () => {
        if (!selectedEmployee) return;

        onDeleteEmployee(selectedEmployee);
        handleCloseMenu();
    };

    const handleRetry = () => {
        setReloadKey((current) => current + 1);
    };

    const getEmployeeName = (employee: Employee) => {
        return employee.profile?.full_name || employee.email;
    };

    const getEmployeeInitials = (employee: Employee) => {
        const firstName = employee.profile?.first_name?.[0] ?? "";
        const lastName = employee.profile?.last_name?.[0] ?? "";

        return `${firstName}${lastName}`.toUpperCase() ||
            employee.email[0]?.toUpperCase() ||
            "?";
    };

    const renderSortLabel = (
        label: string,
        field: EmployeeSortField,
    ) => (
        <TableSortLabel
            active={sortBy === field}
            direction={sortBy === field ? order : "asc"}
            onClick={() => handleSort(field)}
        >
            {label}
        </TableSortLabel>
    );

    return (
        <Box className={styles.container}>
            <Box className={styles.toolbar}>
                <TextField
                    className={styles.search}
                    size="small"
                    value={searchInput}
                    onChange={(event) => handleSearchChange(event.target.value)}
                    placeholder={t("searchPlaceholder")}
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search />
                                </InputAdornment>
                            ),
                        },
                    }}
                />

                {isAdmin && (
                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={onAddEmployee}
                        className={styles.addButton}
                    >
                        {t("addEmployee")}
                    </Button>
                )}
            </Box>

            {error && (
                <Alert
                    severity="error"
                    action={
                        <Button color="inherit" size="small" onClick={handleRetry}>
                            {t("retry")}
                        </Button>
                    }
                    className={styles.alert}
                >
                    {t("loadError")}
                </Alert>
            )}

            <Paper variant="outlined" className={styles.paper}>
                <TableContainer className={styles.tableContainer}>
                    <Table className={styles.table}>
                        <TableHead>
                            <TableRow>
                                <TableCell
                                    className={styles.avatarCell}
                                    aria-label={t("avatar")}
                                />

                                <TableCell>
                                    {renderSortLabel(
                                        t("firstName"),
                                        EmployeeSortField.FirstName,
                                    )}
                                </TableCell>

                                <TableCell>
                                    {renderSortLabel(
                                        t("lastName"),
                                        EmployeeSortField.LastName,
                                    )}
                                </TableCell>

                                <TableCell>
                                    {renderSortLabel(
                                        t("email"),
                                        EmployeeSortField.Email,
                                    )}
                                </TableCell>

                                <TableCell>
                                    {renderSortLabel(
                                        t("department"),
                                        EmployeeSortField.Department,
                                    )}
                                </TableCell>

                                <TableCell>
                                    {renderSortLabel(
                                        t("position"),
                                        EmployeeSortField.Position,
                                    )}
                                </TableCell>

                                <TableCell
                                    className={styles.actionsCell}
                                    aria-label={t("actions")}
                                />
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            {loading ? (
                                <TableRow>
                                    <TableCell colSpan={7} className={styles.statusCell}>
                                        <CircularProgress size={28} />
                                    </TableCell>
                                </TableRow>
                            ) : error ? (
                                <TableRow>
                                    <TableCell colSpan={7} className={styles.statusCell}>
                                        {t("loadError")}
                                    </TableCell>
                                </TableRow>
                            ) : employees.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={7} className={styles.statusCell}>
                                        {t("empty")}
                                    </TableCell>
                                </TableRow>
                            ) : (
                                employees.map((employee) => {
                                    const isCurrentUser = employee.id === user?.id;
                                    const canManage = isAdmin || isCurrentUser;

                                    return (
                                        <TableRow hover key={employee.id}>
                                            <TableCell className={styles.avatarCell}>
                                                <Avatar
                                                    src={employee.profile?.avatar ?? undefined}
                                                    alt={getEmployeeName(employee)}
                                                >
                                                    {getEmployeeInitials(employee)}
                                                </Avatar>
                                            </TableCell>

                                            <TableCell>
                                                {employee.profile?.first_name || "—"}
                                            </TableCell>

                                            <TableCell>
                                                {employee.profile?.last_name || "—"}
                                            </TableCell>

                                            <TableCell>{employee.email}</TableCell>

                                            <TableCell>
                                                {employee.department?.name || "—"}
                                            </TableCell>

                                            <TableCell>
                                                {employee.position?.name || "—"}
                                            </TableCell>

                                            <TableCell className={styles.actionsCell}>
                                                {canManage ? (
                                                    <Tooltip title={t("actions")}>
                                                        <IconButton
                                                            aria-label={t("actions")}
                                                            onClick={(event) =>
                                                                handleOpenMenu(event, employee)
                                                            }
                                                            size="small"
                                                        >
                                                            <MoreVert />
                                                        </IconButton>
                                                    </Tooltip>
                                                ) : (
                                                    <Tooltip title={t("viewDetails")}>
                                                        <IconButton
                                                            aria-label={t("viewDetails")}
                                                            onClick={() => onViewEmployee(employee)}
                                                            size="small"
                                                        >
                                                            <ChevronRight />
                                                        </IconButton>
                                                    </Tooltip>
                                                )}
                                            </TableCell>
                                        </TableRow>
                                    );
                                })
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>

                <TablePagination
                    component="div"
                    count={pagination.total}
                    page={page}
                    rowsPerPage={rowsPerPage}
                    onPageChange={handlePageChange}
                    onRowsPerPageChange={handleRowsPerPageChange}
                    rowsPerPageOptions={[5, 10, 25, 50]}
                    labelRowsPerPage={t("rowsPerPage")}
                    className={styles.pagination}
                />
            </Paper>

            <Menu
                anchorEl={menuAnchor}
                open={Boolean(menuAnchor)}
                onClose={handleCloseMenu}
            >
                <MenuItem onClick={handleEdit}>
                    <EditOutlined fontSize="small" />
                    <Box component="span" className={styles.menuItemText}>
                        {isAdmin ? t("edit") : t("editProfile")}
                    </Box>
                </MenuItem>

                {isAdmin && selectedEmployee?.id !== user?.id && (
                    <MenuItem onClick={handleDelete}>
                        <DeleteOutlined fontSize="small" />
                        <Box component="span" className={styles.menuItemText}>
                            {t("delete")}
                        </Box>
                    </MenuItem>
                )}
            </Menu>
        </Box>
    );
}
