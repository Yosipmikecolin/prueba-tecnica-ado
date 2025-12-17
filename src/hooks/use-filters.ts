import { useState, useMemo } from "react";

interface Data {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

export function useFilters(tasks: Data[]) {
  const [statusFilter, setStatusFilter] = useState<
    "all" | "completed" | "pending"
  >("all");
  const [userFilter, setUserFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      // Estado filtro
      if (statusFilter === "completed" && !task.completed) return false;
      if (statusFilter === "pending" && task.completed) return false;

      // Filtro de usuario
      if (userFilter !== "all" && task.userId !== Number.parseInt(userFilter))
        return false;

      // Filtro de búsqueda
      if (
        searchQuery &&
        !task.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
        return false;

      return true;
    });
  }, [tasks, statusFilter, userFilter, searchQuery]);

  const paginatedTasks = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredTasks.slice(startIndex, endIndex);
  }, [filteredTasks, currentPage]);

  const totalPages = Math.ceil(filteredTasks.length / itemsPerPage);

  const clearFilters = () => {
    setStatusFilter("all");
    setUserFilter("all");
    setSearchQuery("");
    setCurrentPage(1);
  };

  const setStatusFilterWithReset = (value: "all" | "completed" | "pending") => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  const setUserFilterWithReset = (value: string) => {
    setUserFilter(value);
    setCurrentPage(1);
  };

  const setSearchQueryWithReset = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const hasActiveFilters =
    statusFilter !== "all" || userFilter !== "all" || searchQuery !== "";

  return {
    statusFilter,
    setStatusFilter: setStatusFilterWithReset,
    userFilter,
    setUserFilter: setUserFilterWithReset,
    searchQuery,
    setSearchQuery: setSearchQueryWithReset,
    filteredTasks,
    paginatedTasks,
    currentPage,
    setCurrentPage,
    totalPages,
    itemsPerPage,
    clearFilters,
    hasActiveFilters,
  };
}
