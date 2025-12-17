import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface UserProgressData {
  userId: number;
  name: string;
  percentage: number;
  completed: number;
  total: number;
}

interface UserProgressProps {
  userProgress: UserProgressData[];
}

export function UserProgress({ userProgress }: UserProgressProps) {
  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle>Progreso por Usuario</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {userProgress.slice(0, 6).map((user) => (
            <div
              key={user.userId}
              className="flex items-center justify-between p-3 rounded-lg bg-muted"
            >
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">
                  {user.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {user.completed}/{user.total} completadas
                </p>
              </div>
              <div className="text-lg font-bold text-primary">
                {user.percentage}%
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
