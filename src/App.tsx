import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { useFetch } from "@/hooks/use-fetch";
import { useFilters } from "@/hooks/use-filters";
import { LoadingSpinner } from "@/components/loading-spinner";
import { ErrorMessage } from "@/components/error-message";
import { StatsPanel } from "@/components/stats-panel";
import { UserProgress } from "@/components/user-progress";
import { FilterBar } from "@/components/filter-bar";
import { TaskCard } from "@/components/task-card";
import { TaskModal } from "@/components/task-modal";
import { Pagination } from "@/components/pagination";

interface Task {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

interface AppUser {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: {
    name: string;
  };
}

function App() {
  const {
    data: tasks,
    loading: tasksLoading,
    error: tasksError,
  } = useFetch<Task[]>("https://jsonplaceholder.typicode.com/todos");
  const {
    data: users,
    loading: usersLoading,
    error: usersError,
  } = useFetch<AppUser[]>("https://jsonplaceholder.typicode.com/users");

  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const {
    statusFilter,
    setStatusFilter,
    userFilter,
    setUserFilter,
    searchQuery,
    setSearchQuery,
    filteredTasks,
    paginatedTasks,
    clearFilters,
    currentPage,
    setCurrentPage,
    totalPages,
    itemsPerPage,
    hasActiveFilters,
  } = useFilters(tasks || []);

  const stats = useMemo(() => {
    if (!tasks || !users)
      return { total: 0, completed: 0, pending: 0, userProgress: [] };

    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const pending = total - completed;

    const userProgress = users.map((user) => {
      const userTasks = tasks.filter((t) => t.userId === user.id);
      const userCompleted = userTasks.filter((t) => t.completed).length;
      const percentage =
        userTasks.length > 0
          ? Math.round((userCompleted / userTasks.length) * 100)
          : 0;
      return {
        userId: user.id,
        name: user.name,
        percentage,
        completed: userCompleted,
        total: userTasks.length,
      };
    });

    return { total, completed, pending, userProgress };
  }, [tasks, users]);

  const getUserById = (userId: number) => users?.find((u) => u.id === userId);
  const selectedTaskUser = selectedTask
    ? getUserById(selectedTask.userId)
    : null;

  const loading = tasksLoading || usersLoading;
  if (loading) {
    return <LoadingSpinner />;
  }

  const error = tasksError || usersError;
  if (error) {
    return (
      <ErrorMessage message={error} onRetry={() => window.location.reload()} />
    );
  }

  if (!tasks || !users) {
    return <ErrorMessage message="No se pudieron cargar los datos" />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-foreground text-balance">
            Task Manager Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            Gestiona y visualiza todas tus tareas
          </p>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <StatsPanel
            total={stats.total}
            completed={stats.completed}
            pending={stats.pending}
          />
        </div>

        <div className="mb-8">
          <UserProgress userProgress={stats.userProgress} />
        </div>

        <div className="mb-6">
          <FilterBar
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            userFilter={userFilter}
            setUserFilter={setUserFilter}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            users={users}
            clearFilters={clearFilters}
            hasActiveFilters={hasActiveFilters}
          />
        </div>

        {/* Tasks List */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-foreground">
              Tareas ({filteredTasks.length})
            </h2>
          </div>

          {filteredTasks.length === 0 ? (
            <Card className="border-border">
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">
                  No se encontraron tareas con los filtros seleccionados
                </p>
              </CardContent>
            </Card>
          ) : (
            <>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {paginatedTasks.map((task) => {
                  const user = getUserById(task.userId);
                  return (
                    <TaskCard
                      key={task.id}
                      task={task}
                      userName={user?.name || "Unknown"}
                      onClick={() => setSelectedTask(task)}
                    />
                  );
                })}
              </div>

              <div className="mt-6">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                  totalItems={filteredTasks.length}
                  itemsPerPage={itemsPerPage}
                />
              </div>
            </>
          )}
        </div>
      </div>

      <TaskModal
        task={selectedTask}
        user={selectedTaskUser || null}
        onClose={() => setSelectedTask(null)}
      />
    </div>
  );
}

export default App;
