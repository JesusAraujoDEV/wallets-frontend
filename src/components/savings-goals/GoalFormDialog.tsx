import { Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { SavingsGoal, SavingsGoalPayload } from "@/lib/savingsGoalSchema";
import { GoalAmountFields } from "./GoalAmountFields";
import { GoalScheduleFields } from "./GoalScheduleFields";
import { InstallmentPreview } from "./InstallmentPreview";
import { toPayload } from "./goalFormValues";
import { useGoalForm } from "./useGoalForm";

type GoalFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  goal: SavingsGoal | null;
  submitting: boolean;
  onSubmit: (payload: SavingsGoalPayload) => void;
};

export function GoalFormDialog({ open, onOpenChange, goal, submitting, onSubmit }: GoalFormDialogProps) {
  const { t } = useTranslation();
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useGoalForm(open, goal);
  register("targetDate", { required: t("savingsGoals.form.targetDateRequired") });
  const values = watch();
  const isEdit = goal !== null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95vw] sm:w-full max-w-md sm:max-w-lg max-h-[85vh] overflow-y-auto rounded-xl">
        <DialogHeader>
          <DialogTitle>{t(isEdit ? "savingsGoals.form.editTitle" : "savingsGoals.form.createTitle")}</DialogTitle>
          <DialogDescription>{t("savingsGoals.form.description")}</DialogDescription>
        </DialogHeader>
        <form className="space-y-4" onSubmit={handleSubmit((v) => onSubmit(toPayload(v)))}>
          <GoalAmountFields
            register={register}
            errors={errors}
            currency={values.currency}
            setCurrency={(c) => setValue("currency", c)}
          />
          <GoalScheduleFields
            values={values}
            setValue={setValue}
            targetDateError={errors.targetDate?.message}
          />
          <InstallmentPreview values={values} savedAmount={goal?.saved_amount ?? 0} />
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
