import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, CheckCircle2, Circle } from "lucide-react";

interface StatsPanelProps {
  total: number;
  completed: number;
  pending: number;
}

export function StatsPanel({ total, completed, pending }: StatsPanelProps) {
  const completedPercentage =
    total > 0 ? Math.round((completed / total) * 100) : 0;
  const pendingPercentage = total > 0 ? Math.round((pending / total) * 100) : 0;

  return (
    <div className="grid gap-6 md:grid-cols-3">
      <Card className="border-border">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total de Tareas</CardTitle>
          <BarChart3 className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{total}</div>
          <p className="text-xs text-muted-foreground mt-1">
            Todas las tareas del sistema
          </p>
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Completadas</CardTitle>
          <CheckCircle2 className="h-4 w-4 text-success" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-success">{completed}</div>
          <p className="text-xs text-muted-foreground mt-1">
            {completedPercentage}% del total
          </p>
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Pendientes</CardTitle>
          <Circle className="h-4 w-4 text-warning" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-warning">{pending}</div>
          <p className="text-xs text-muted-foreground mt-1">
            {pendingPercentage}% del total
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
