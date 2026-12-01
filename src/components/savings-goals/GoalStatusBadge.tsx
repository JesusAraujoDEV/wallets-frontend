import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui/badge";
import type { GoalStatus } from "@/lib/savingsGoalSchema";

const STATUS_CLASSES: Record<GoalStatus, string> = {
  completed: "bg-emerald-600 hover:bg-emerald-700 text-white",
  on_track: "bg-sky-600 hover:bg-sky-700 text-white",
  behind: "bg-amber-500 hover:bg-amber-600 text-white",
  overdue: "bg-destructive hover:bg-destructive/90 text-destructive-foreground",
};

export function GoalStatusBadge({ status }: { status: GoalStatus }) {
  const { t } = useTranslation();
  return <Badge className={STATUS_CLASSES[status]}>{t(`savingsGoals.status.${status}`)}</Badge>;
}
