
"use client";

import { useState } from "react";
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
} from "@mui/material";
import { useTranslations } from "next-intl";

import type { Employee } from "@/features/employees/model/types/employee.types";
import EmployeesTable from "./EmployeesTable";

type EmployeeAction = "add" | "edit" | "delete" | "view";

interface ActiveDialog {
    action: EmployeeAction;
    employee: Employee | null;
}

export default function EmployeesTableContainer() {
    const t = useTranslations("Employees");

    const [dialog, setDialog] = useState<ActiveDialog | null>(null);

    const handleClose = () => setDialog(null);

    const getDialogTitle = () => {
        if (!dialog) return "";

        if (dialog.action === "add") return t("addEmployee");
        if (dialog.action === "edit") return t("edit");
        if (dialog.action === "delete") return t("delete");

        return t("viewDetails");
    };

    return (
        <>
            <EmployeesTable
                onAddEmployee={() =>
                    setDialog({ action: "add", employee: null })
                }
                onEditEmployee={(employee) =>
                    setDialog({ action: "edit", employee })
                }
                onDeleteEmployee={(employee) =>
                    setDialog({ action: "delete", employee })
                }
                onViewEmployee={(employee) =>
                    setDialog({ action: "view", employee })
                }
            />

            <Dialog
                open={Boolean(dialog)}
                onClose={handleClose}
                fullWidth
                maxWidth="sm"
            >
                <DialogTitle>{getDialogTitle()}</DialogTitle>

                <DialogContent>
                    {dialog?.employee && (
                        <>
                            {dialog.employee.profile?.full_name || dialog.employee.email}
                        </>
                    )}
                </DialogContent>

                <DialogActions>
                    <Button onClick={handleClose}>
                        {t("close")}
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
}
