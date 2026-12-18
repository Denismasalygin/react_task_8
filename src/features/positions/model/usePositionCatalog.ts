import { useCallback, useEffect, useState } from "react";

import {
  createPosition,
  deletePosition,
  getPositionCatalog,
  updatePosition,
} from "../api/positions.api";

import type { Position } from "./positions.types";

export function usePositionCatalog() {
  const [positions, setPositions] = useState<Position[]>([]);
  const [positionName, setPositionName] = useState("");
  const [positionToEdit, setPositionToEdit] = useState<Position | null>(null);
  const [positionToDelete, setPositionToDelete] = useState<Position | null>(null);

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const [error, setError] = useState("");

  const loadPositions = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const result = await getPositionCatalog();
      setPositions(result);
    } catch (error) {
      console.error("Failed to load position catalog:", error);
      setError("loadError");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    getPositionCatalog()
      .then((result) => {
        if (isMounted) {
          setPositions(result);
        }
      })
      .catch((error) => {
        console.error("Failed to load position catalog:", error);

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
    setPositionName("");
    setError("");
    setIsAddDialogOpen(true);
  };

  const handleCloseAddDialog = () => {
    if (isSaving) return;

    setIsAddDialogOpen(false);
    setPositionName("");
  };

  const handleAddPosition = async () => {
    if (!positionName.trim() || isSaving) return;

    setIsSaving(true);
    setError("");

    try {
      const position = await createPosition({
        name: positionName.trim(),
      });

      setPositions((previous) =>
        [...previous, { ...position, _count: { users: 0 } }].sort((a, b) =>
          a.name.localeCompare(b.name),
        ),
      );

      setIsAddDialogOpen(false);
      setPositionName("");
    } catch (error) {
      console.error("Failed to create position:", error);
      setError("saveError");
    } finally {
      setIsSaving(false);
    }
  };

  const handleOpenEditDialog = (position: Position) => {
    setPositionToEdit(position);
    setPositionName(position.name);
    setError("");
    setIsEditDialogOpen(true);
  };

  const handleCloseEditDialog = () => {
    if (isSaving) return;

    setIsEditDialogOpen(false);
    setPositionToEdit(null);
    setPositionName("");
  };

  const handleUpdatePosition = async () => {
    if (!positionToEdit || !positionName.trim() || isSaving) return;

    setIsSaving(true);
    setError("");

    try {
      const updatedPosition = await updatePosition(positionToEdit.id, {
        name: positionName.trim(),
      });

      setPositions((previous) =>
        previous
          .map((position) =>
            position.id === updatedPosition.id
              ? { ...updatedPosition, _count: position._count }
              : position,
          )
          .sort((a, b) => a.name.localeCompare(b.name)),
      );

      setIsEditDialogOpen(false);
      setPositionToEdit(null);
      setPositionName("");
    } catch (error) {
      console.error("Failed to update position:", error);
      setError("saveError");
    } finally {
      setIsSaving(false);
    }
  };

  const handleOpenDeleteDialog = (position: Position) => {
    setPositionToDelete(position);
    setIsDeleteDialogOpen(true);
  };

  const handleCloseDeleteDialog = () => {
    if (isDeleting) return;

    setIsDeleteDialogOpen(false);
    setPositionToDelete(null);
  };

  const handleDeletePosition = async () => {
    if (!positionToDelete || isDeleting) return;

    setIsDeleting(true);
    setError("");

    try {
      await deletePosition(positionToDelete.id);

      setPositions((previous) =>
        previous.filter((position) => position.id !== positionToDelete.id),
      );

      setIsDeleteDialogOpen(false);
      setPositionToDelete(null);
    } catch (error) {
      console.error("Failed to delete position:", error);
      setError("deleteError");
      await loadPositions();
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    positions,
    positionName,
    positionToDelete,
    isAddDialogOpen,
    isEditDialogOpen,
    isDeleteDialogOpen,
    isLoading,
    isSaving,
    isDeleting,
    error,
    canSave: Boolean(positionName.trim()),
    setPositionName,
    handleOpenAddDialog,
    handleCloseAddDialog,
    handleAddPosition,
    handleOpenEditDialog,
    handleCloseEditDialog,
    handleUpdatePosition,
    handleOpenDeleteDialog,
    handleCloseDeleteDialog,
    handleDeletePosition,
  };
}
