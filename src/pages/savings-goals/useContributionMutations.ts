import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useToast } from "@/components/ui/use-toast";
import { addContribution, deleteContribution, SAVINGS_GOALS_QUERY_KEY, type ContributionResult } from "@/lib/savingsGoals";
import type { ContributionPayload, SavingsGoal } from "@/lib/savingsGoalSchema";
import { mergeContributionResult } from "./mergeContributionResult";
import { useGoalFeedback } from "./useGoalFeedback";

export function useContributionMutations(goalId: string) {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { t } = useTranslation();
  const { fail } = useGoalFeedback();
  const detailKey = [...SAVINGS_GOALS_QUERY_KEY, "detail", goalId];

  async function applyResult(titleKey: string, result: ContributionResult, removedId?: string) {
    toast({ title: t(titleKey) });
    // Lists are marked stale without refetching; the detail cache is replaced from the response.
    await queryClient.invalidateQueries({ queryKey: SAVINGS_GOALS_QUERY_KEY, refetchType: "none" });
    queryClient.setQueryData<SavingsGoal>(detailKey, (prev) => mergeContributionResult(prev, result, removedId));
  }

  const addMutation = useMutation({
    mutationFn: (payload: ContributionPayload) => addContribution(goalId, payload),
    onSuccess: (result) => applyResult("savingsGoals.toast.contributionAdded", result),
    onError: (error) => fail("savingsGoals.toast.contributionError", error),
  });

  const removeMutation = useMutation({
    mutationFn: (contributionId: string) => deleteContribution(goalId, contributionId),
    onSuccess: (result, contributionId) => applyResult("savingsGoals.toast.contributionDeleted", result, contributionId),
    onError: (error) => fail("savingsGoals.toast.contributionError", error),
  });

  return { addMutation, removeMutation };
}
