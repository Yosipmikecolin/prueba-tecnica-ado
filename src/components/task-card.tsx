import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Circle, User } from "lucide-react";

interface Task {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

interface TaskCardProps {
  task: Task;
  userName: string;
  onClick: () => void;
}

export function TaskCard({ task, userName, onClick }: TaskCardProps) {
  return (
    <Card
      className="border-border bg-white/80 backdrop-blur-sm dark:bg-slate-950/50 hover:border-primary transition-colors cursor-pointer"
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <Badge
            variant={task.completed ? "default" : "secondary"}
            className="shrink-0"
          >
            {task.completed ? (
              <>
                <CheckCircle2 className="h-3 w-3 mr-1" />
                Completada
              </>
            ) : (
              <>
                <Circle className="h-3 w-3 mr-1" />
                Pendiente
              </>
            )}
          </Badge>
          <span className="text-xs text-muted-foreground ml-2">#{task.id}</span>
        </div>

        <h3 className="text-sm font-medium text-foreground mb-2 line-clamp-2 text-balance">
          {task.title}
        </h3>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <User className="h-3 w-3" />
          {userName}
        </div>
      </CardContent>
    </Card>
  );
}
