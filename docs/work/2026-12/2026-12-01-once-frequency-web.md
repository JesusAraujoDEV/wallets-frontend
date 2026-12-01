# 2026-12-01 — "Una sola vez" frequency for subscriptions

## What changed
Both frequency option lists (`pages/subscriptions/types.ts`, `components/subscription-create-dialog/types.ts`) gain `once`. `SubscriptionCard` now translates the frequency and shows "Completada" for an inactive `once` item instead of "Pausada".

## Why
Story [`stories/one-time-payments/001-once-frequency-web.md`](../../stories/one-time-payments/001-once-frequency-web.md); backend `wallets-backend` one-time-payments/001.

## How
- `frequencyLabelKey` and `statusLabelKey` helpers in `pages/subscriptions/types.ts`.
- Keys `subscriptions.frequencyOnce`, `subscriptions.completed` in es/en/de.
- No client-side occurrence projection exists (calendar plots `next_date` only), so nothing else needed `once` handling.

## Promoted knowledge
None.

## Follow-ups
- [ ] `daily` is offered in the selector but rejected by the backend Joi schema (pre-existing).
