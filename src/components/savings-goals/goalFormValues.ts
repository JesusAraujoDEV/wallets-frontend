import type { GoalFrequency, SavingsGoal, SavingsGoalPayload } from "@/lib/savingsGoalSchema";

export type GoalFormValues = {
  name: string;
  targetAmount: number;
  currency: string;
  targetDate: string;
  frequency: GoalFrequency;
  startDate: string;
};

export function toFormValues(goal: SavingsGoal | null): GoalFormValues {
  return {
    name: goal?.name ?? "",
    targetAmount: goal?.target_amount ?? (undefined as unknown as number),
    currency: goal?.currency ?? "USD",
    targetDate: goal?.target_date ?? "",
    frequency: goal?.frequency ?? "monthly",
    startDate: goal?.start_date ?? "",
  };
}

export function toPayload(values: GoalFormValues): SavingsGoalPayload {
  return {
    name: values.name.trim(),
    target_amount: values.targetAmount,
    currency: values.currency,
    target_date: values.targetDate,
    frequency: values.frequency,
    ...(values.startDate ? { start_date: values.startDate } : {}),
  };
}
