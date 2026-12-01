import { useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useToast } from "@/components/ui/use-toast";
import { SAVINGS_GOALS_QUERY_KEY } from "@/lib/savingsGoals";

export function useGoalFeedback() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { t } = useTranslation();

  async function succeed(titleKey: string) {
    toast({ title: t(titleKey) });
    await queryClient.invalidateQueries({ queryKey: SAVINGS_GOALS_QUERY_KEY });
  }

  function fail(titleKey: string, error: unknown) {
    const description = error instanceof Error ? error.message : t("savingsGoals.toast.retry");
    toast({ title: t(titleKey), description, variant: "destructive" });
  }

  return { succeed, fail };
}
