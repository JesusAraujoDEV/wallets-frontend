import { useEffect } from "react";
import { useForm } from "react-hook-form";
import type { SavingsGoal } from "@/lib/savingsGoalSchema";
import { toFormValues, type GoalFormValues } from "./goalFormValues";

export function useGoalForm(open: boolean, goal: SavingsGoal | null) {
  const form = useForm<GoalFormValues>({ defaultValues: toFormValues(null) });
  const { reset } = form;
  useEffect(() => { if (open) reset(toFormValues(goal)); }, [open, goal, reset]);
  return form;
}
