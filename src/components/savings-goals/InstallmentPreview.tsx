import { useTranslation } from "react-i18next";
import { formatCurrency } from "@/components/debt-card/formatCurrency";
import { countPeriods, previewInstallment } from "@/lib/savingsGoalPeriods";
import type { GoalFormValues } from "./goalFormValues";

type InstallmentPreviewProps = { values: GoalFormValues; savedAmount: number };

export function InstallmentPreview({ values, savedAmount }: InstallmentPreviewProps) {
  const { t } = useTranslation();
  const remaining = (Number(values.targetAmount) || 0) - savedAmount;
  const periods = values.targetDate ? countPeriods(values.frequency, values.startDate, values.targetDate) : 0;
  const installment = previewInstallment(remaining, periods);
  if (installment === null) return null;
  return (
    <div className="rounded-lg border border-border bg-muted/40 p-3 text-sm">
      <span className="font-semibold text-foreground">{formatCurrency(installment, values.currency)}</span>{" "}
      <span className="text-muted-foreground">
        {t(`savingsGoals.per.${values.frequency}`)} · {t("savingsGoals.form.periodsLeft", { count: periods })}
      </span>
    </div>
  );
}
