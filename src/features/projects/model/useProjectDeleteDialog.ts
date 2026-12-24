import { useState } from "react";

export function useProjectDeleteDialog() {
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const handleOpenDeleteDialog = (hasSelectedProjects: boolean) => {
    if (!hasSelectedProjects) return;
    setIsDeleteDialogOpen(true);
  };

  const handleCloseDeleteDialog = (isDeleting: boolean) => {
    if (isDeleting) return;
    setIsDeleteDialogOpen(false);
  };

  const closeAfterDelete = () => {
    setIsDeleteDialogOpen(false);
  };

  return {
    isDeleteDialogOpen,
    handleOpenDeleteDialog,
    handleCloseDeleteDialog,
    closeAfterDelete,
  };
}
