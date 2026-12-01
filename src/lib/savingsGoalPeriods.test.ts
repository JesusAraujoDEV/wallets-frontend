import dayjs from "dayjs";
import { countPeriods, previewInstallment } from "./savingsGoalPeriods";

// Mirrors the backend story's test scenario: 5000 USD by 2027-06-30, monthly from 2026-12-01.
const today = dayjs("2026-12-01");
const checks: [string, boolean][] = [
  ["monthly Dec..Jun = 7", countPeriods("monthly", "2026-12-01", "2027-06-30", today) === 7],
  ["installment 4500/7 = 642.86", previewInstallment(4500, 7) === 642.86],
  ["weekly 4 weeks = 5", countPeriods("weekly", "2026-12-01", "2026-12-29", today) === 5],
  ["twice monthly Dec..Jan = 3", countPeriods("twice_monthly", "2026-12-01", "2027-01-10", today) === 3],
  ["overdue = 0", countPeriods("monthly", "2026-01-01", "2026-11-01", today) === 0],
  ["no date left = 1", countPeriods("monthly", "2026-11-05", "2026-12-03", today) === 1],
  ["monthly on 31st clamps Feb", countPeriods("monthly", "2027-01-31", "2027-02-28", today) === 2],
];
const failed = checks.filter(([, ok]) => !ok).map(([name]) => name);
if (failed.length) throw new Error(`savingsGoalPeriods failed: ${failed.join(", ")}`);
