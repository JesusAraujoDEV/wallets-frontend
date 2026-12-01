import { useState } from "react";
import { AlertCircle, Loader2, Plus, Target } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { GoalCard } from "@/components/savings-goals/GoalCard";
import { GoalFormDialog } from "@/components/savings-goals/GoalFormDialog";
import type { SavingsGoalPayload } from "@/lib/savingsGoalSchema";
import { useSavingsGoalMutations } from "./savings-goals/useSavingsGoalMutations";
import { useSavingsGoalsQuery } from "./savings-goals/useSavingsGoalsQuery";

export default function SavingsGoals() {
  const { t } = useTranslation();
  const [showArchived, setShowArchived] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const goalsQuery = useSavingsGoalsQuery(showArchived);
  const { createMutation } = useSavingsGoalMutations();
  const goals = goalsQuery.data ?? [];

  function handleCreate(payload: SavingsGoalPayload) {
    createMutation.mutate(payload, { onSuccess: () => setFormOpen(false) });
  }

  return (
    <div className="space-y-6">
      <Card className="border-border bg-card shadow-sm">
        <CardHeader className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <CardTitle className="flex items-center gap-2 text-2xl text-card-foreground">
                <Target className="h-6 w-6" />
                {t("savingsGoals.title")}
              </CardTitle>
              <CardDescription>{t("savingsGoals.subtitle")}</CardDescription>
            </div>
            <Button type="button" className="w-full sm:w-auto" onClick={() => setFormOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              {t("savingsGoals.newGoal")}
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Switch id="show-archived" checked={showArchived} onCheckedChange={setShowArchived} />
            <Label htmlFor="show-archived">{t("savingsGoals.showArchived")}</Label>
          </div>
        </CardHeader>
      </Card>

      {goalsQuery.isLoading && (
        <div className="flex items-center justify-center gap-2 py-8 text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" />
          {t("common.loading")}
        </div>
      )}

      {goalsQuery.isError && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>{t("savingsGoals.loadError")}</AlertTitle>
          <AlertDescription>{goalsQuery.error.message}</AlertDescription>
        </Alert>
      )}

      {goalsQuery.isSuccess && goals.length === 0 && (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>{t("savingsGoals.emptyTitle")}</AlertTitle>
          <AlertDescription>{t("savingsGoals.emptyDescription")}</AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {goals.map((goal) => <GoalCard key={goal.id} goal={goal} />)}
      </div>

      <GoalFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        goal={null}
        submitting={createMutation.isPending}
        onSubmit={handleCreate}
      />
    </div>
  );
}
