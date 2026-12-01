# 001 — Savings goals web UI

- **Status:** Delivered
- **Feature:** savings-goals ([README](README.md))
- **Date:** 2026-12-01
- **Branch:** `feat/savings-goals`
- **Depends on:** `wallets-backend` story savings-goals/001 (API)

## Narrative

As a Wallets user, I want to create savings goals with a target amount, date and frequency, so that I know how much to set aside each period and whether I am on track.

## Acceptance criteria

1. Sidebar shows "Metas de ahorro" linking to `/savings-goals`; it replaces the former "Ahorros" entry, and `/savings` redirects to `/savings-goals`. Accounts of type `meta_ahorro` remain listed and editable in Cuentas like any other account.
2. The list shows one card per non-archived goal: name, progress bar with %, "saved de target", installment with frequency label ("por semana" / "2 al mes" / "por mes"), next contribution date and a status badge (Completada / Al día / Atrasada / Vencida). A switch "Mostrar archivadas" also lists archived goals (dimmed).
3. "Nueva meta" opens a form with name, target amount, currency, frequency ("1 a la semana" / "2 al mes" / "1 al mes"), target date and optional start date; while filling it, a preview shows installment = remaining / number of periods until the target date.
4. Clicking a card opens `/savings-goals/:id` with the summary, contributions list (newest first), and actions: add contribution, edit, archive/unarchive, delete (with confirmation).
5. Adding or deleting a contribution updates saved amount, progress, installment and status on screen immediately (from the API response, no reload).
6. All copy is in the i18n files (es/en/de).

## Edge cases

- No goals → empty-state message.
- Completed or overdue goal → no installment line, no next date.
- API errors → destructive toast with the server message.

## Test scenarios

- **User saves for a car with monthly contributions**
  - **Steps:** log in → Metas de ahorro → Nueva meta → name "Carro", 5000 USD, "1 al mes", target 2027-06-30, start 2026-12-01 → preview shows 714,29 US$ por mes · 7 aportes restantes → Guardar → open the card → Agregar aporte 500 → summary shows 500 de 5000, 642,86 US$ por mes.
  - **Data:** any existing user (scenario creates its own goal); run on 2026-12-01 for the exact figures.
  - **Expected result:** goal listed with 10% progress; contribution of 500 listed in the detail.

## Out of scope

- Icon / color pickers (API accepts them; UI does not set them yet).
- Linking contributions to accounts/transactions (backend out of scope too).
- Migrating existing `meta_ahorro` accounts into goals (they stay as normal accounts).

## Estimation

| Milestone | Est. hours | Started | Finished | Actual hours | Notes |
|-----------|-----------|---------|----------|--------------|-------|
| API client + zod schema + period math | 0.75 | 2026-12-01 09:35 -04:00 | 2026-12-01 09:45 -04:00 | 0.2 | |
| Hooks + list/detail pages + form/dialogs | 1.5 | 2026-12-01 09:45 -04:00 | 2026-12-01 09:52 -04:00 | 0.15 | |
| Routes, nav, i18n, verification | 0.5 | 2026-12-01 09:52 -04:00 | 2026-12-01 09:56 -04:00 | 0.1 | contract alignment for contribution responses included |
| Merge: remove old Ahorros page, redirect, docs | 0.25 | 2026-12-01 10:00 -04:00 | 2026-12-01 10:05 -04:00 | 0.1 | |
| Docs (story + work log) | 0.25 | 2026-12-01 09:56 -04:00 | 2026-12-01 09:58 -04:00 | 0.05 | |

## Open questions

- None.

## Changes

- 2026-12-01: user decision to merge — the old "Ahorros" page (`/savings`, accounts of type `meta_ahorro`) is removed; `/savings` redirects here. Criterion 1 updated.

## Validation

- Pending (needs the backend running).
