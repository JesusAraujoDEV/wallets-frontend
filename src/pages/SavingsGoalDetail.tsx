import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/savings-goals/ConfirmDialog";
import { ContributionDialog } from "@/components/savings-goals/ContributionDialog";
import { ContributionList } from "@/components/savings-goals/ContributionList";
import { GoalActions } from "@/components/savings-goals/GoalActions";
import { GoalFormDialog } from "@/components/savings-goals/GoalFormDialog";
import { GoalSummary } from "@/components/savings-goals/GoalSummary";
import type { Contribution, ContributionPayload, SavingsGoalPayload } from "@/lib/savingsGoalSchema";
import { useContributionMutations } from "./savings-goals/useContributionMutations";
import { useSavingsGoalMutations } from "./savings-goals/useSavingsGoalMutations";
import { useSavingsGoalQuery } from "./savings-goals/useSavingsGoalQuery";

export default function SavingsGoalDetail() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id = "" } = useParams();
  const goalQuery = useSavingsGoalQuery(id);
  const { updateMutation, deleteMutation } = useSavingsGoalMutations();
  const { addMutation, removeMutation } = useContributionMutations(id);
  const [editOpen, setEditOpen] = useState(false);
  const [contributeOpen, setContributeOpen] = useState(false);
  const [deleteGoalOpen, setDeleteGoalOpen] = useState(false);
  const [deletingContribution, setDeletingContribution] = useState<Contribution | null>(null);
  const goal = goalQuery.data;

  if (goalQuery.isLoading) {
    return <Loader2 className="mx-auto my-8 h-5 w-5 animate-spin text-muted-foreground" />;
  }
  if (!goal) {
    return <p className="py-8 text-center text-muted-foreground">{goalQuery.error?.message ?? t("savingsGoals.notFound")}</p>;
  }

  const handleEdit = (payload: SavingsGoalPayload) =>
    updateMutation.mutate({ id, payload }, { onSuccess: () => setEditOpen(false) });
  const handleArchive = () => updateMutation.mutate({ id, payload: { archived: !goal.archived } });
  const handleDeleteGoal = () => deleteMutation.mutate(id, { onSuccess: () => navigate("/savings-goals") });
  const handleContribute = (payload: ContributionPayload) =>
    addMutation.mutate(payload, { onSuccess: () => setContributeOpen(false) });
  const handleDeleteContribution = () =>
    deletingContribution &&
    removeMutation.mutate(deletingContribution.id, { onSuccess: () => setDeletingContribution(null) });

  return (
    <div className="space-y-6">
      <Button asChild variant="ghost" size="sm">
        <Link to="/savings-goals">
          <ArrowLeft className="mr-2 h-4 w-4" />
          {t("savingsGoals.back")}
        </Link>
      </Button>

      <Card className="border-border bg-card shadow-sm">
        <CardContent className="space-y-4 p-4">
          <GoalSummary goal={goal} />
          <GoalActions
            isArchived={goal.archived}
            onContribute={() => setContributeOpen(true)}
            onEdit={() => setEditOpen(true)}
            onToggleArchive={handleArchive}
            onDelete={() => setDeleteGoalOpen(true)}
          />
        </CardContent>
      </Card>

      <Card className="border-border bg-card shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">{t("savingsGoals.contribution.title")}</CardTitle>
        </CardHeader>
        <CardContent>
          <ContributionList
            contributions={goal.contributions ?? []}
            currency={goal.currency}
            onDelete={setDeletingContribution}
          />
        </CardContent>
      </Card>

      <GoalFormDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        goal={goal}
        submitting={updateMutation.isPending}
        onSubmit={handleEdit}
      />
      <ContributionDialog
        open={contributeOpen}
        onOpenChange={setContributeOpen}
        suggestedAmount={goal.installment_amount}
        submitting={addMutation.isPending}
        onSubmit={handleContribute}
      />
      <ConfirmDialog
        open={deleteGoalOpen}
        onOpenChange={setDeleteGoalOpen}
        title={t("savingsGoals.confirmDeleteTitle")}
        description={t("savingsGoals.confirmDeleteDescription", { name: goal.name })}
        isPending={deleteMutation.isPending}
        onConfirm={handleDeleteGoal}
      />
      <ConfirmDialog
        open={deletingContribution !== null}
        onOpenChange={(open) => !open && setDeletingContribution(null)}
        title={t("savingsGoals.contribution.confirmDeleteTitle")}
        description={t("savingsGoals.contribution.confirmDeleteDescription")}
        isPending={removeMutation.isPending}
        onConfirm={handleDeleteContribution}
      />
    </div>
  );
}
