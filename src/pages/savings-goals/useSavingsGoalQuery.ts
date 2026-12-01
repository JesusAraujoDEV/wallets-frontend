import { useQuery } from "@tanstack/react-query";
import { fetchSavingsGoal, SAVINGS_GOALS_QUERY_KEY } from "@/lib/savingsGoals";

export function useSavingsGoalQuery(id: string) {
  return useQuery({
    queryKey: [...SAVINGS_GOALS_QUERY_KEY, "detail", id],
    queryFn: () => fetchSavingsGoal(id),
    enabled: Boolean(id),
  });
}
