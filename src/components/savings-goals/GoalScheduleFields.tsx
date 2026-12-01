import type { UseFormSetValue } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UniversalDatePicker } from "@/components/UniversalDatePicker";
import { GOAL_FREQUENCIES, type GoalFrequency } from "@/lib/savingsGoalSchema";
import type { GoalFormValues } from "./goalFormValues";

const VALIDATE = { shouldValidate: true };

type GoalScheduleFieldsProps = {
  values: GoalFormValues;
  setValue: UseFormSetValue<GoalFormValues>;
  targetDateError?: string;
};

export function GoalScheduleFields({ values, setValue, targetDateError }: GoalScheduleFieldsProps) {
  const { t } = useTranslation();
  return (
    <>
      <div className="space-y-2">
        <Label>{t("savingsGoals.form.frequency")}</Label>
        <Select value={values.frequency} onValueChange={(v) => setValue("frequency", v as GoalFrequency, VALIDATE)}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            {GOAL_FREQUENCIES.map((f) => (
              <SelectItem key={f} value={f}>{t(`savingsGoals.frequency.${f}`)}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="goal-target-date">{t("savingsGoals.form.targetDate")}</Label>
          <UniversalDatePicker id="goal-target-date" value={values.targetDate} onChange={(d) => setValue("targetDate", d, VALIDATE)} />
          {targetDateError && <p className="text-xs text-destructive">{targetDateError}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="goal-start-date">{t("savingsGoals.form.startDate")}</Label>
          <UniversalDatePicker id="goal-start-date" value={values.startDate} onChange={(d) => setValue("startDate", d, VALIDATE)} />
        </div>
      </div>
    </>
  );
}
