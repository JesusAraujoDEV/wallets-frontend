import { useTranslation } from "react-i18next";
import { Progress } from "@/components/ui/progress";
import { formatCurrency } from "@/components/debt-card/formatCurrency";
import type { SavingsGoal } from "@/lib/savingsGoalSchema";
import { GoalStatusBadge } from "./GoalStatusBadge";

const PERCENT = 100;

export function GoalSummary({ goal }: { goal: SavingsGoal }) {
  const { t } = useTranslation();
  const percent = Math.min(Math.round(goal.progress * PERCENT), PERCENT);
  return (
    <div className="space-y-3">
      <div className="flex items-start justify-between gap-2">
        <p className="min-w-0 flex-1 truncate text-base font-semibold text-foreground">{goal.name}</p>
        <GoalStatusBadge status={goal.status} />
      </div>
      <div className="space-y-1">
        <div className="flex items-baseline justify-between text-sm">
          <span className="text-muted-foreground">
            {t("savingsGoals.savedOf", {
              saved: formatCurrency(goal.saved_amount, goal.currency),
              target: formatCurrency(goal.target_amount, goal.currency),
            })}
          </span>
          <span className="text-xs text-muted-foreground">{percent}%</span>
        </div>
        <Progress value={percent} className="h-2" />
      </div>
      {goal.installment_amount !== null && (
        <p className="text-sm text-foreground">
          {formatCurrency(goal.installment_amount, goal.currency)}{" "}
          <span className="text-muted-foreground">{t(`savingsGoals.per.${goal.frequency}`)}</span>
        </p>
      )}
      {goal.next_contribution_date && (
        <p className="text-xs text-muted-foreground">
          {t("savingsGoals.nextContribution", { date: goal.next_contribution_date })}
        </p>
      )}
    </div>
  );
}
