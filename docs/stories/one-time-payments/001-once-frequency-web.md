# 001 — One-time option in subscriptions (web)

- **Status:** Delivered
- **Feature:** one-time-payments ([README](README.md))
- **Date:** 2026-12-01
- **Branch:** `main` (requested directly by the owner; not committed)
- **Depends on:** `wallets-backend` story one-time-payments/001 (`frequency: 'once'`)

## Narrative

As a user with installments on fixed, non-periodic dates (225 USD on 2026-12-07, 2026-12-28, 2027-01-18, …), I want to register each one as a fixed expense that happens once, so it appears in upcoming payments and creates its pending transaction on the date without repeating.

## Acceptance criteria

1. The frequency selector (create and edit) offers "Una sola vez" / "One time" / "Einmalig" (`once`).
2. Subscription cards show the translated frequency label (previously the raw API value).
3. An inactive `once` item shows the badge "Completada" / "Completed" / "Abgeschlossen" instead of "Pausada"; it stays in the list with the existing inactive styling.
4. The calendar shows an active `once` item on its `next_date` only (it already plots only `next_date`).

## Test scenarios

- **Register an installment**
  - **Steps:** Subscriptions → new → frequency "Una sola vez", date 2026-12-07, 225 USD, manual → save.
  - **Expected result:** card reads "Próximo cobro: 2026-12-07 · Frecuencia: Una sola vez", badge "Activa"; after the backend run it shows "Completada".

## Out of scope

- Creating a whole installment plan in one form.
- The existing "daily" option, which the backend rejects (pre-existing; not touched).

## Estimation

| Milestone | Est. hours | Started | Finished | Actual hours | Notes |
|-----------|-----------|---------|----------|--------------|-------|
| Option + labels (es/en/de) + status badge | 0.5 | 2026-12-01 16:10 -04:00 | 2026-12-01 16:18 -04:00 | 0.13 | lint 0 errors, build OK, tsc only pre-existing TS5097 in `src/main.tsx` |

## Open questions

- None.

## Changes

- None.

## Validation

- Pending manual check in the browser against a backend with the `once` change deployed.
