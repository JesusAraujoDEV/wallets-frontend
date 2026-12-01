import { Archive, ArchiveRestore, Pencil, Plus, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";

type GoalActionsProps = {
  isArchived: boolean;
  onContribute: () => void;
  onEdit: () => void;
  onToggleArchive: () => void;
  onDelete: () => void;
};

export function GoalActions({ isArchived, onContribute, onEdit, onToggleArchive, onDelete }: GoalActionsProps) {
  const { t } = useTranslation();
  const ArchiveIcon = isArchived ? ArchiveRestore : Archive;
  return (
    <div className="flex flex-wrap gap-2">
      <Button type="button" size="sm" onClick={onContribute}>
        <Plus className="mr-2 h-4 w-4" />
        {t("savingsGoals.contribution.add")}
      </Button>
      <Button type="button" size="sm" variant="outline" onClick={onEdit}>
        <Pencil className="mr-2 h-4 w-4" />
        {t("common.edit")}
      </Button>
      <Button type="button" size="sm" variant="outline" onClick={onToggleArchive}>
        <ArchiveIcon className="mr-2 h-4 w-4" />
        {t(isArchived ? "savingsGoals.unarchive" : "savingsGoals.archive")}
      </Button>
      <Button type="button" size="sm" variant="outline" className="text-destructive hover:text-destructive" onClick={onDelete}>
        <Trash2 className="mr-2 h-4 w-4" />
        {t("common.delete")}
      </Button>
    </div>
  );
}
