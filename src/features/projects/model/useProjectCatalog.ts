import { useCallback, useEffect, useMemo, useState } from "react";

import { createProject, deleteProject, getProjects, updateProject } from "../api/projects.api";

import type { Project } from "../api/projects.api";
import type { ProjectFormValues, ProjectSortDirection } from "./projects.types";

export function useProjectCatalog() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProjectIds, setSelectedProjectIds] = useState<string[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const [isProjectDialogOpen, setIsProjectDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const [dialogMode, setDialogMode] = useState<"create" | "update">("create");
  const [sortDirection, setSortDirection] = useState<ProjectSortDirection>("desc");
  const [error, setError] = useState("");

  const loadCatalog = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const result = await getProjects();
      setProjects(result);
    } catch (error) {
      console.error("Failed to load project catalog:", error);
      setError("loadError");
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    const fetchCatalog = async () => {
      try {
        const result = await getProjects();

        if (isMounted) {
          setProjects(result);
        }
      } catch (error) {
        console.error("Failed to load project catalog:", error);

        if (isMounted) {
          setError("loadError");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchCatalog();

    return () => {
      isMounted = false;
    };
  }, []);

  const displayedProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return projects
      .filter((project) =>
        [project.name, project.internal_name, project.domain, project.description].some((value) =>
          value.toLowerCase().includes(query),
        ),
      )
      .sort((first, second) => {
        const comparison = first.name.localeCompare(second.name);
        return sortDirection === "asc" ? comparison : -comparison;
      });
  }, [projects, searchQuery, sortDirection]);

  const selectedProjects = useMemo(
    () => projects.filter((project) => selectedProjectIds.includes(project.id)),
    [projects, selectedProjectIds],
  );

  const hasSelectedProjects = selectedProjectIds.length > 0;

  const handleToggleProject = (projectId: string) => {
    setSelectedProjectIds((previous) =>
      previous.includes(projectId)
        ? previous.filter((id) => id !== projectId)
        : [...previous, projectId],
    );
  };

  const handleOpenCreateDialog = () => {
    setSelectedProject(null);
    setDialogMode("create");
    setIsProjectDialogOpen(true);
  };

  const handleOpenUpdateDialog = (project: Project) => {
    setSelectedProject(project);
    setDialogMode("update");
    setIsProjectDialogOpen(true);
  };

  const handleCloseProjectDialog = () => {
    if (isSaving) return;
    setIsProjectDialogOpen(false);
    setSelectedProject(null);
  };

  const handleSubmitProject = async (values: ProjectFormValues) => {
    if (isSaving) return;

    setIsSaving(true);
    setError("");

    try {
      const data = {
        name: values.name.trim(),
        internal_name: values.internal_name.trim(),
        domain: values.domain.trim(),
        start_date: values.start_date,
        end_date: values.end_date || null,
        description: values.description.trim(),
      };

      if (dialogMode === "create") {
        await createProject(data);
      } else if (selectedProject) {
        await updateProject(selectedProject.id, data);
      }

      await loadCatalog();
      setIsProjectDialogOpen(false);
      setSelectedProject(null);
    } catch (error) {
      console.error("Failed to save project:", error);
      setError("saveError");
      throw error;
    } finally {
      setIsSaving(false);
    }
  };

  const handleOpenDeleteDialog = () => {
    if (!hasSelectedProjects) return;
    setIsDeleteDialogOpen(true);
  };

  const handleCloseDeleteDialog = () => {
    if (isDeleting) return;
    setIsDeleteDialogOpen(false);
  };

  const handleDeleteSelected = async () => {
    if (!hasSelectedProjects || isDeleting) return;

    setIsDeleting(true);
    setError("");

    try {
      await Promise.all(selectedProjectIds.map((projectId) => deleteProject(projectId)));

      setSelectedProjectIds([]);
      setIsDeleteDialogOpen(false);

      await loadCatalog();
    } catch (error) {
      console.error("Failed to delete selected projects:", error);
      setError("deleteError");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleSort = () => {
    setSortDirection((previous) => (previous === "asc" ? "desc" : "asc"));
  };

  return {
    projects: displayedProjects,
    selectedProjects,
    selectedProjectIds,
    selectedProject,
    searchQuery,
    dialogMode,
    sortDirection,
    isProjectDialogOpen,
    isDeleteDialogOpen,
    isLoading,
    isSaving,
    isDeleting,
    error,
    hasSelectedProjects,
    setSearchQuery,
    handleToggleProject,
    handleOpenCreateDialog,
    handleOpenUpdateDialog,
    handleCloseProjectDialog,
    handleSubmitProject,
    handleOpenDeleteDialog,
    handleCloseDeleteDialog,
    handleDeleteSelected,
    handleSort,
    loadCatalog,
  };
}
