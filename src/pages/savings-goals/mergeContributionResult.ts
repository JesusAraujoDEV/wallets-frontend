import type { ContributionResult } from "@/lib/savingsGoals";
import type { SavingsGoal } from "@/lib/savingsGoalSchema";

// The contribution endpoints return the recalculated goal; keep the cached
// contributions list in sync locally instead of refetching the detail.
export function mergeContributionResult(
  previous: SavingsGoal | undefined,
  result: ContributionResult,
  removedId?: string,
): SavingsGoal {
  if (result.goal.contributions) return result.goal;
  const kept = (previous?.contributions ?? []).filter((c) => c.id !== removedId);
  const contributions = result.contribution ? [result.contribution, ...kept] : kept;
  return { ...result.goal, contributions };
}
