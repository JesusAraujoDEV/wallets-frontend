# 2026-12-01 — Savings goals replace the "Ahorros" page

## What changed
The old "Ahorros" page (`src/pages/Savings.tsx`, accounts of type `meta_ahorro`), its sidebar entry and its i18n keys (`nav.savings`, `savings.*` in es/en/de) were removed. `/savings` now redirects to `/savings-goals`.

## Why
User decision: "Metas de ahorro" (see [2026-12-01-savings-goals-web.md](2026-12-01-savings-goals-web.md)) replaces "Ahorros"; two savings entries in the sidebar were redundant.

## How
Route swapped for `<Navigate replace>` in `src/App.tsx`; nav item dropped in `navigationItems.ts`. The `account-manager` components/hooks the old page used are shared with `AccountManager` and were kept. Accounts of type `meta_ahorro` stay visible and editable in Cuentas: the account list is unfiltered and edits PATCH only name/currency, preserving the type.

## Promoted knowledge
Story `docs/stories/savings-goals/001-savings-goals-web.md` (criterion 1 + Changes).

## Follow-ups
- None.
