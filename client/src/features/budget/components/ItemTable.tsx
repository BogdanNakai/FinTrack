import ButtonActions from "@/components/buttons/ButtonActions";
import ElementTitleCategory from "@/components/ui/ElementTitleCategory";
import ProgressLine from "@/components/ui/progressLine/ProgressLine";
import { useMoneyFormatter } from "@/hooks/useMoney";
import type { IBudgetForm } from "@/types/budget.type";

interface IItemTableProps {
  budgets: IBudgetForm[];
}

const ItemTable = ({ budgets }: IItemTableProps) => {
  const moneyFormatter = useMoneyFormatter();

  return (
    <>
      {budgets.map((budget) => {
        const spent = budget.budgetSpent ?? 0;
        const remaining = budget.budgetLimit - spent;
        const percent =
          budget.budgetLimit > 0 ? (spent / budget.budgetLimit) * 100 : 0;

        return (
          <div
            key={budget.idRecord}
            role="row"
            className="flex min-h-14 items-center gap-4 border-b border-line px-4 text-ink transition-colors last:border-b-0 hover:bg-[#f8fafc]"
          >
            <div role="cell" className="w-[170px] shrink-0 min-w-0 text-sm">
              <ElementTitleCategory category={budget.category} />
            </div>
            <div
              role="cell"
              className="w-[110px] shrink-0 text-right text-sm tabular-nums"
            >
              {moneyFormatter.format(budget.budgetLimit)}
            </div>
            <div
              role="cell"
              className="w-[110px] shrink-0 text-right text-sm tabular-nums"
            >
              {moneyFormatter.format(spent)}
            </div>
            <div
              role="cell"
              className={`w-[110px] shrink-0 text-right text-sm font-medium tabular-nums ${
                remaining < 0 ? "text-[#b91c1c]" : "text-ink"
              }`}
            >
              {moneyFormatter.format(remaining)}
            </div>
            <div role="cell" className="min-w-0 flex-1">
              <ProgressLine parsent={percent} />
            </div>
            <div
              role="cell"
              className="flex w-[104px] shrink-0 justify-center"
            >
              <ButtonActions idRecord={budget.idRecord} entity="budget" />
            </div>
          </div>
        );
      })}
    </>
  );
};

export default ItemTable;
