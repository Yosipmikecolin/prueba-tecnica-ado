import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, X } from "lucide-react";

interface AppUser {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: {
    name: string;
  };
}

interface FilterBarProps {
  statusFilter: "all" | "completed" | "pending";
  setStatusFilter: (value: "all" | "completed" | "pending") => void;
  userFilter: string;
  setUserFilter: (value: string) => void;
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  users: AppUser[];
  clearFilters: () => void;
  hasActiveFilters: boolean;
}

export function FilterBar({
  statusFilter,
  setStatusFilter,
  userFilter,
  setUserFilter,
  searchQuery,
  setSearchQuery,
  users,
  clearFilters,
  hasActiveFilters,
}: FilterBarProps) {
  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="text-lg">Filtros</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-4">
          {/* Status Filter */}
          <div className="">
            <label className="text-sm font-medium text-foreground mb-2 block">
              Estado
            </label>
            <Select
              value={statusFilter}
              onValueChange={(value: any) => setStatusFilter(value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                <SelectItem value="completed">Completadas</SelectItem>
                <SelectItem value="pending">Pendientes</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Filtro de usuario */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Usuario
            </label>
            <Select value={userFilter} onValueChange={setUserFilter}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los usuarios</SelectItem>
                {users.map((user) => (
                  <SelectItem key={user.id} value={user.id.toString()}>
                    {user.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Filtro de busqueda */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Buscar
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por título..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Boton para limpiar filtros */}
          <div className="flex items-end">
            <Button
              variant="outline"
              onClick={clearFilters}
              className="w-full bg-transparent"
              disabled={!hasActiveFilters}
            >
              <X className="h-4 w-4 mr-2" />
              Limpiar Filtros
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
