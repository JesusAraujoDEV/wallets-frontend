import { z } from "zod";
import { apiFetch } from "@/lib/http";
import {
  contributionSchema,
  savingsGoalSchema,
  type ContributionPayload,
  type SavingsGoal,
  type SavingsGoalPayload,
} from "@/lib/savingsGoalSchema";

export const SAVINGS_GOALS_QUERY_KEY = ["savings-goals"] as const;

const BASE = "savings-goals";
type Envelope = { data?: unknown };

function goalPath(id: string) {
  return `${BASE}/${encodeURIComponent(id)}`;
}

function parseGoal(response: Envelope): SavingsGoal {
  return savingsGoalSchema.parse(response.data);
}

export async function fetchSavingsGoals(includeArchived: boolean): Promise<SavingsGoal[]> {
  const query = includeArchived ? "?archived=true" : "";
  const response = await apiFetch<Envelope>(`${BASE}${query}`);
  return z.array(savingsGoalSchema).parse(response.data ?? []);
}

export async function fetchSavingsGoal(id: string): Promise<SavingsGoal> {
  return parseGoal(await apiFetch<Envelope>(goalPath(id)));
}

export async function createSavingsGoal(payload: SavingsGoalPayload): Promise<SavingsGoal> {
  const response = await apiFetch<Envelope>(BASE, { method: "POST", body: JSON.stringify(payload) });
  return parseGoal(response);
}

export async function updateSavingsGoal(
  id: string,
  payload: Partial<SavingsGoalPayload> & { archived?: boolean },
): Promise<SavingsGoal> {
  const response = await apiFetch<Envelope>(goalPath(id), { method: "PUT", body: JSON.stringify(payload) });
  return parseGoal(response);
}

export async function deleteSavingsGoal(id: string): Promise<void> {
  await apiFetch(goalPath(id), { method: "DELETE" });
}

const contributionResultSchema = z.object({
  contribution: contributionSchema.optional(),
  goal: savingsGoalSchema,
});

export type ContributionResult = z.infer<typeof contributionResultSchema>;

export async function addContribution(id: string, payload: ContributionPayload): Promise<ContributionResult> {
  const response = await apiFetch<Envelope>(`${goalPath(id)}/contributions`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
  return contributionResultSchema.parse(response.data);
}

export async function deleteContribution(id: string, contributionId: string): Promise<ContributionResult> {
  const response = await apiFetch<Envelope>(`${goalPath(id)}/contributions/${encodeURIComponent(contributionId)}`, {
    method: "DELETE",
  });
  return contributionResultSchema.parse(response.data);
}
