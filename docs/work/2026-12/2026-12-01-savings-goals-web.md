# 2026-12-01 — Savings goals (metas de ahorro) web UI

## What changed
New `/savings-goals` list and `/savings-goals/:id` detail pages, sidebar entry, create/edit form with a local installment preview, contributions add/delete, archive and delete. API client validates responses with zod.

## Why
Epic "Metas de ahorro" (web is source of truth; mobile mirrors it). Backend API built in parallel in `wallets-backend`.

## How
Mirrors the debts domain: `src/lib/savingsGoals.ts` (client) + `src/lib/savingsGoalSchema.ts` (zod types), react-query hooks in `src/pages/savings-goals/`, components in `src/components/savings-goals/`. The form preview uses `src/lib/savingsGoalPeriods.ts`, a copy of the backend schedule rules; the API's `installment_amount` stays authoritative. Contribution endpoints return the recalculated goal, which replaces the detail cache without refetch.

## Promoted knowledge
None (story `docs/stories/savings-goals/001-savings-goals-web.md` holds the behavior).

## Follow-ups
- [ ] Icon/color pickers for goals.
- [ ] Mirror in `platica-app` (in progress in parallel).
