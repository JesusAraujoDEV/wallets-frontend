import dayjs, { type Dayjs } from "dayjs";
import type { GoalFrequency } from "@/lib/savingsGoalSchema";

const DAYS_PER_WEEK = 7;
const MID_MONTH_DAY = 15;

// ponytail: local mirror of the backend schedule rules (story 001 in wallets-backend),
// used only for the form preview; the API's installment_amount stays authoritative.
function scheduleDates(frequency: GoalFrequency, start: Dayjs, end: Dayjs): Dayjs[] {
  const dates: Dayjs[] = [];
  if (frequency === "weekly") {
    for (let d = start; !d.isAfter(end, "day"); d = d.add(DAYS_PER_WEEK, "day")) dates.push(d);
    return dates;
  }
  for (let m = start.startOf("month"); !m.isAfter(end, "day"); m = m.add(1, "month")) {
    const days = frequency === "twice_monthly" ? [1, MID_MONTH_DAY] : [Math.min(start.date(), m.daysInMonth())];
    days.forEach((day) => dates.push(m.date(day)));
  }
  return dates.filter((d) => !d.isBefore(start, "day") && !d.isAfter(end, "day"));
}

export function countPeriods(frequency: GoalFrequency, startDate: string, targetDate: string, today = dayjs()): number {
  const target = dayjs(targetDate);
  if (!target.isValid() || target.isBefore(today, "day")) return 0;
  const start = startDate ? dayjs(startDate) : today;
  const remaining = scheduleDates(frequency, start, target).filter((d) => !d.isBefore(today, "day"));
  return Math.max(remaining.length, 1);
}

export function previewInstallment(remaining: number, periods: number): number | null {
  if (periods <= 0 || remaining <= 0) return null;
  return Math.ceil((remaining / periods) * 100) / 100;
}
