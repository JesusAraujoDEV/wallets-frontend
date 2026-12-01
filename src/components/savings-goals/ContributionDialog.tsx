import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import dayjs from "dayjs";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UniversalDatePicker } from "@/components/UniversalDatePicker";
import type { ContributionPayload } from "@/lib/savingsGoalSchema";

const MIN_AMOUNT = 0.01;

type ContributionDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  suggestedAmount: number | null;
  submitting: boolean;
  onSubmit: (payload: ContributionPayload) => void;
};

function emptyContribution(amount: number | null): ContributionPayload {
  return { amount: amount ?? (undefined as unknown as number), date: dayjs().format("YYYY-MM-DD"), note: "" };
}

export function ContributionDialog({ open, onOpenChange, suggestedAmount, submitting, onSubmit }: ContributionDialogProps) {
  const { t } = useTranslation();
  const { register, handleSubmit, watch, setValue, reset, formState: { errors } } = useForm<ContributionPayload>();
  useEffect(() => { if (open) reset(emptyContribution(suggestedAmount)); }, [open, suggestedAmount, reset]);

  const submit = handleSubmit(({ note, ...rest }) => onSubmit(note?.trim() ? { ...rest, note: note.trim() } : rest));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95vw] sm:w-full max-w-md rounded-xl">
        <DialogHeader>
          <DialogTitle>{t("savingsGoals.contribution.add")}</DialogTitle>
        </DialogHeader>
        <form className="space-y-4" onSubmit={submit}>
          <div className="space-y-2">
            <Label htmlFor="contribution-amount">{t("savingsGoals.contribution.amount")}</Label>
            <Input
              id="contribution-amount"
              type="number"
              step="0.01"
              min="0"
              {...register("amount", {
                valueAsNumber: true,
                required: t("savingsGoals.form.amountRequired"),
                min: { value: MIN_AMOUNT, message: t("savingsGoals.form.amountRequired") },
              })}
            />
            {errors.amount && <p className="text-xs text-destructive">{errors.amount.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="contribution-date">{t("savingsGoals.contribution.date")}</Label>
            <UniversalDatePicker id="contribution-date" value={watch("date") ?? ""} onChange={(d) => setValue("date", d)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contribution-note">{t("savingsGoals.contribution.note")}</Label>
            <Input id="contribution-note" {...register("note")} />
          </div>
          <DialogFooter className="flex-col gap-2 sm:flex-row sm:gap-3">
            <Button type="button" variant="outline" className="w-full sm:w-auto" onClick={() => onOpenChange(false)}>
              {t("common.cancel")}
            </Button>
            <Button type="submit" className="w-full sm:w-auto" disabled={submitting}>
              {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {t("common.save")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
