import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import type { SavingsGoal } from "@/lib/savingsGoalSchema";
import { GoalSummary } from "./GoalSummary";

export function GoalCard({ goal }: { goal: SavingsGoal }) {
  return (
    <Link to={`/savings-goals/${goal.id}`} className="block rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <Card className={`border-border bg-card transition-colors hover:bg-accent/40 ${goal.archived ? "opacity-60" : ""}`}>
        <CardContent className="p-4">
          <GoalSummary goal={goal} />
        </CardContent>
      </Card>
    </Link>
  );
}
