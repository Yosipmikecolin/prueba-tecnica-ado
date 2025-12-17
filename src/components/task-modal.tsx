import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  CheckCircle2,
  Circle,
  Building2,
  Mail,
  Phone,
  User,
} from "lucide-react";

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

interface TaskModalProps {
  task: Task | null;
  user: AppUser | null;
  onClose: () => void;
}

export function TaskModal({ task, user, onClose }: TaskModalProps) {
  return (
    <Dialog open={!!task} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-balance">
            Detalle de la Tarea
          </DialogTitle>
        </DialogHeader>

        {task && user && (
          <div className="space-y-6">
            {/* Informacion de la tarea */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <Badge
                  variant={task.completed ? "default" : "secondary"}
                  className="text-sm"
                >
                  {task.completed ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 mr-1" />
                      Completada
                    </>
                  ) : (
                    <>
                      <Circle className="h-4 w-4 mr-1" />
                      Pendiente
                    </>
                  )}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  ID: #{task.id}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-foreground mb-2 text-balance">
                {task.title}
              </h3>
            </div>

            {/* Informacion del usuario */}
            <div className="border-t border-border pt-6">
              <h4 className="text-sm font-semibold text-foreground mb-4">
                Información del Usuario
              </h4>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <User className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {user.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Nombre completo
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {user.email}
                    </p>
                    <p className="text-xs text-muted-foreground">Email</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {user.phone}
                    </p>
                    <p className="text-xs text-muted-foreground">Teléfono</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Building2 className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {user.company.name}
                    </p>
                    <p className="text-xs text-muted-foreground">Empresa</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <Button onClick={onClose}>Cerrar</Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
