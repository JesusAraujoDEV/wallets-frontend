import { useMutation } from "@tanstack/react-query";
import { createSavingsGoal, deleteSavingsGoal, updateSavingsGoal } from "@/lib/savingsGoals";
import type { SavingsGoalPayload } from "@/lib/savingsGoalSchema";
import { useGoalFeedback } from "./useGoalFeedback";

type UpdateArgs = { id: string; payload: Partial<SavingsGoalPayload> & { archived?: boolean } };

export function useSavingsGoalMutations() {
  const { succeed, fail } = useGoalFeedback();

  const createMutation = useMutation({
    mutationFn: (payload: SavingsGoalPayload) => createSavingsGoal(payload),
    onSuccess: () => succeed("savingsGoals.toast.created"),
    onError: (error) => fail("savingsGoals.toast.saveError", error),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: UpdateArgs) => updateSavingsGoal(id, payload),
    onSuccess: () => succeed("savingsGoals.toast.updated"),
    onError: (error) => fail("savingsGoals.toast.saveError", error),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteSavingsGoal(id),
    onSuccess: () => succeed("savingsGoals.toast.deleted"),
    onError: (error) => fail("savingsGoals.toast.deleteError", error),
  });

  return { createMutation, updateMutation, deleteMutation };
}
