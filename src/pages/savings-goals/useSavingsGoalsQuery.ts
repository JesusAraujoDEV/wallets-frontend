import { useQuery } from "@tanstack/react-query";
import { fetchSavingsGoals, SAVINGS_GOALS_QUERY_KEY } from "@/lib/savingsGoals";

export function useSavingsGoalsQuery(includeArchived: boolean) {
  return useQuery({
    queryKey: [...SAVINGS_GOALS_QUERY_KEY, { includeArchived }],
    queryFn: () => fetchSavingsGoals(includeArchived),
  });
}
