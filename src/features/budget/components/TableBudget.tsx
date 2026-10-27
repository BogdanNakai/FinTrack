import type { IBudgetForm } from "@/types/budget.type";
import ItemTable from "./ItemTable";

interface ITableBudgetProps {
  budgets: IBudgetForm[];
}

const TableBudget = ({ budgets }: ITableBudgetProps) => {
  return (
    <div role="table" aria-label="Budgets" className="max-w-full">
      <div
        role="row"
        className="flex h-14 items-center gap-4 border-b border-line bg-[#f1f5f9] px-4 text-muted"
      >
        <div
          role="columnheader"
          className="flex-[0_1_18%] text-sm font-medium"
        >
          Category
        </div>
        <div
          role="columnheader"
          className="flex-[0_1_13.3%] text-right text-sm font-medium"
        >
          Limit
        </div>
        <div
          role="columnheader"
          className="flex-[0_1_13.3%] text-right text-sm font-medium"
        >
          Spent
        </div>
        <div
          role="columnheader"
          className="flex-[0_1_13.3%] text-right text-sm font-medium"
        >
          Remaining
        </div>
        <div
          role="columnheader"
          className="flex-[0_1_25%] text-center text-sm font-medium"
        >
          Progress
        </div>
        <div
          role="columnheader"
          className="flex-[0_1_8.3%] text-center text-sm font-medium"
        >
          Actions
        </div>
      </div>
      <ItemTable budgets={budgets} />
    </div>
  );
};

export default TableBudget;
