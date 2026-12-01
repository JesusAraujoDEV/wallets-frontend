import { Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/components/debt-card/formatCurrency";
import type { Contribution } from "@/lib/savingsGoalSchema";

type ContributionListProps = {
  contributions: Contribution[];
  currency: string;
  onDelete: (contribution: Contribution) => void;
};

export function ContributionList({ contributions, currency, onDelete }: ContributionListProps) {
  const { t } = useTranslation();
  if (contributions.length === 0) {
    return <p className="py-6 text-center text-sm text-muted-foreground">{t("savingsGoals.contribution.empty")}</p>;
  }
  return (
    <ul className="divide-y divide-border">
      {contributions.map((c) => (
        <li key={c.id} className="flex items-center justify-between gap-3 py-3">
          <div className="min-w-0">
            <p className="text-sm font-medium text-foreground">{formatCurrency(c.amount, currency)}</p>
            <p className="truncate text-xs text-muted-foreground">{c.note ? `${c.date} · ${c.note}` : c.date}</p>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-destructive hover:text-destructive"
            onClick={() => onDelete(c)}
            aria-label={t("savingsGoals.contribution.delete")}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </li>
      ))}
    </ul>
  );
}
