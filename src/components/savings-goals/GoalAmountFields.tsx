import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { GoalFormValues } from "./goalFormValues";

const CURRENCIES = ["USD", "EUR", "VES"] as const;
const MIN_AMOUNT = 0.01;

type GoalAmountFieldsProps = {
  register: UseFormRegister<GoalFormValues>;
  errors: FieldErrors<GoalFormValues>;
  currency: string;
  setCurrency: (currency: string) => void;
};

export function GoalAmountFields({ register, errors, currency, setCurrency }: GoalAmountFieldsProps) {
  const { t } = useTranslation();
  return (
    <>
      <div className="space-y-2">
        <Label htmlFor="goal-name">{t("savingsGoals.form.name")}</Label>
        <Input
          id="goal-name"
          placeholder={t("savingsGoals.form.namePlaceholder")}
          {...register("name", { required: t("savingsGoals.form.nameRequired") })}
        />
        {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
      </div>
      <div className="grid grid-cols-[1fr_auto] gap-2">
        <div className="space-y-2">
          <Label htmlFor="goal-amount">{t("savingsGoals.form.targetAmount")}</Label>
          <Input
            id="goal-amount"
            type="number"
            step="0.01"
            min="0"
            {...register("targetAmount", {
              valueAsNumber: true,
              required: t("savingsGoals.form.amountRequired"),
              min: { value: MIN_AMOUNT, message: t("savingsGoals.form.amountRequired") },
            })}
          />
          {errors.targetAmount && <p className="text-xs text-destructive">{errors.targetAmount.message}</p>}
        </div>
        <div className="space-y-2">
          <Label>{t("savingsGoals.form.currency")}</Label>
          <Select value={currency} onValueChange={setCurrency}>
            <SelectTrigger className="w-24"><SelectValue /></SelectTrigger>
            <SelectContent>
              {CURRENCIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>
    </>
  );
}
