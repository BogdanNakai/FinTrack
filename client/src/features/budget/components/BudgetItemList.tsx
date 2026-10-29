import ButtonActions from "@/components/buttons/ButtonActions";
import ElementTitleCategory from "@/components/ui/ElementTitleCategory";
import ProgressLine from "@/components/ui/progressLine/ProgressLine";
import { useMoneyFormatter } from "@/hooks/useMoney";
import type { IBudgetForm } from "@/types/budget.type";

interface IBudgetItemListProps {
  budgets: IBudgetForm[];
}

const BudgetItemList = ({ budgets }: IBudgetItemListProps) => {
  const moneyFormatter = useMoneyFormatter();

  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:hidden">
      {budgets.map((budget) => {
        const spent = budget.budgetSpent ?? 0;
        const remaining = budget.budgetLimit - spent;
        const percent =
          budget.budgetLimit > 0 ? (spent / budget.budgetLimit) * 100 : 0;

        return (
          <li
            key={budget.idRecord}
            className="rounded-xl border border-line bg-white p-4 shadow-card"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 text-sm text-ink">
                <ElementTitleCategory category={budget.category} />
              </div>
              <div className="shrink-0 text-right">
                <p
                  className={`text-sm font-semibold tabular-nums ${
                    remaining < 0 ? "text-[#b91c1c]" : "text-ink"
                  }`}
                >
                  {moneyFormatter.format(remaining)}
                </p>
                <p className="text-xs text-muted">remaining</p>
              </div>
            </div>

            <div className="pt-3">
              <ProgressLine parsent={percent} />
            </div>

            <div className="mt-3 flex items-center justify-between gap-2 border-t border-line pt-3">
              <p className="text-xs text-muted">
                <span className="font-medium text-ink">
                  {moneyFormatter.format(spent)}
                </span>{" "}
                spent of{" "}
                <span className="font-medium text-ink">
                  {moneyFormatter.format(budget.budgetLimit)}
                </span>
              </p>
              <ButtonActions idRecord={budget.idRecord} entity="budget" />
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default BudgetItemList;
