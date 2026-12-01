import { z } from "zod";

export const GOAL_FREQUENCIES = ["weekly", "twice_monthly", "monthly"] as const;
export const GOAL_STATUSES = ["completed", "on_track", "behind", "overdue"] as const;

const money = z.coerce.number();
const nullableMoney = z.coerce.number().nullable().optional().transform((v) => v ?? null);

export const contributionSchema = z.object({
  id: z.coerce.string(),
  amount: money,
  date: z.string(),
  note: z.string().nullable().optional(),
});

export const savingsGoalSchema = z.object({
  id: z.coerce.string(),
  name: z.string(),
  target_amount: money,
  currency: z.string(),
  target_date: z.string(),
  start_date: z.string().nullable().optional(),
  frequency: z.enum(GOAL_FREQUENCIES),
  icon: z.string().nullable().optional(),
  color: z.string().nullable().optional(),
  archived: z.boolean().optional().default(false),
  saved_amount: money,
  remaining_amount: money,
  progress: money,
  periods_remaining: z.coerce.number(),
  installment_amount: nullableMoney,
  next_contribution_date: z.string().nullable().optional(),
  expected_saved_amount: money,
  status: z.enum(GOAL_STATUSES),
  contributions: z.array(contributionSchema).optional(),
});

export type GoalFrequency = (typeof GOAL_FREQUENCIES)[number];
export type GoalStatus = (typeof GOAL_STATUSES)[number];
export type SavingsGoal = z.infer<typeof savingsGoalSchema>;
export type Contribution = z.infer<typeof contributionSchema>;

export type SavingsGoalPayload = {
  name: string;
  target_amount: number;
  currency: string;
  target_date: string;
  frequency: GoalFrequency;
  start_date?: string;
  icon?: string;
  color?: string;
};

export type ContributionPayload = { amount: number; date: string; note?: string };
