import { useCallback, useEffect, useState } from "react";

import {
  createDepartment,
  deleteDepartment,
  getDepartmentCatalog,
  updateDepartment,
} from "../api/departments.api";

import type { Department } from "./departments.types";

export function useDepartmentCatalog() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [departmentName, setDepartmentName] = useState("");
  const [departmentToEdit, setDepartmentToEdit] = useState<Department | null>(null);
  const [departmentToDelete, setDepartmentToDelete] = useState<Department | null>(null);

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const [error, setError] = useState("");

  const loadDepartments = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const result = await getDepartmentCatalog();
      setDepartments(result);
    } catch (error) {
      console.error("Failed to load department catalog:", error);
      setError("loadError");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    getDepartmentCatalog()
      .then((result) => {
        if (isMounted) {
          setDepartments(result);
        }
      })
      .catch((error) => {
        console.error("Failed to load department catalog:", error);

        if (isMounted) {
          setError("loadError");
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleOpenAddDialog = () => {
    setDepartmentName("");
    setError("");
    setIsAddDialogOpen(true);
  };

  const handleCloseAddDialog = () => {
    if (isSaving) return;

    setIsAddDialogOpen(false);
    setDepartmentName("");
  };

  const handleAddDepartment = async () => {
    if (!departmentName.trim() || isSaving) return;

    setIsSaving(true);
    setError("");

    try {
      const department = await createDepartment({
        name: departmentName.trim(),
      });

      setDepartments((previous) =>
        [...previous, { ...department, _count: { users: 0 } }].sort((a, b) =>
          a.name.localeCompare(b.name),
        ),
      );

      setIsAddDialogOpen(false);
      setDepartmentName("");
    } catch (error) {
      console.error("Failed to create department:", error);
      setError("saveError");
    } finally {
      setIsSaving(false);
    }
  };

  const handleOpenEditDialog = (department: Department) => {
    setDepartmentToEdit(department);
    setDepartmentName(department.name);
    setError("");
    setIsEditDialogOpen(true);
  };

  const handleCloseEditDialog = () => {
    if (isSaving) return;

    setIsEditDialogOpen(false);
    setDepartmentToEdit(null);
    setDepartmentName("");
  };

  const handleUpdateDepartment = async () => {
    if (!departmentToEdit || !departmentName.trim() || isSaving) return;

    setIsSaving(true);
    setError("");

    try {
      const updatedDepartment = await updateDepartment(departmentToEdit.id, {
        name: departmentName.trim(),
      });

      setDepartments((previous) =>
        previous
          .map((department) =>
            department.id === updatedDepartment.id
              ? { ...updatedDepartment, _count: department._count }
              : department,
          )
          .sort((a, b) => a.name.localeCompare(b.name)),
      );

      setIsEditDialogOpen(false);
      setDepartmentToEdit(null);
      setDepartmentName("");
    } catch (error) {
      console.error("Failed to update department:", error);
      setError("saveError");
    } finally {
      setIsSaving(false);
    }
  };

  const handleOpenDeleteDialog = (department: Department) => {
    setDepartmentToDelete(department);
    setIsDeleteDialogOpen(true);
  };

  const handleCloseDeleteDialog = () => {
    if (isDeleting) return;

    setIsDeleteDialogOpen(false);
    setDepartmentToDelete(null);
  };

  const handleDeleteDepartment = async () => {
    if (!departmentToDelete || isDeleting) return;

    setIsDeleting(true);
    setError("");

    try {
      await deleteDepartment(departmentToDelete.id);

      setDepartments((previous) =>
        previous.filter((department) => department.id !== departmentToDelete.id),
      );

      setIsDeleteDialogOpen(false);
      setDepartmentToDelete(null);
    } catch (error) {
      console.error("Failed to delete department:", error);
      setError("deleteError");
      await loadDepartments();
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    departments,
    departmentName,
    departmentToDelete,
    isAddDialogOpen,
    isEditDialogOpen,
    isDeleteDialogOpen,
    isLoading,
    isSaving,
    isDeleting,
    error,
    canSave: Boolean(departmentName.trim()),
    setDepartmentName,
    handleOpenAddDialog,
    handleCloseAddDialog,
    handleAddDepartment,
    handleOpenEditDialog,
    handleCloseEditDialog,
    handleUpdateDepartment,
    handleOpenDeleteDialog,
    handleCloseDeleteDialog,
    handleDeleteDepartment,
  };
}
