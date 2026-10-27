import type { ITransactionForm } from "@/types/transaction.types";
import ItemTableTransaction from "./ItemTableTransaction";

interface ITableTransactionProps {
  transactions: ITransactionForm[];
  currentPage: number;
}

const TableTransaction = ({
  transactions,
  currentPage,
}: ITableTransactionProps) => {
  return (
    <div role="table" aria-label="Transactions">
      <div
        role="row"
        className="flex h-14 items-center gap-4 border-b border-line bg-[#f1f5f9] px-4 text-muted"
      >
        <div
          role="columnheader"
          className="w-[104px] shrink-0 text-sm font-medium"
        >
          Date
        </div>
        <div
          role="columnheader"
          className="w-[150px] shrink-0 text-sm font-medium"
        >
          Category
        </div>
        <div
          role="columnheader"
          className="min-w-0 flex-1 text-sm font-medium"
        >
          Description
        </div>
        <div
          role="columnheader"
          className="w-[110px] shrink-0 text-right text-sm font-medium"
        >
          Amount
        </div>
        <div
          role="columnheader"
          className="w-[96px] shrink-0 text-center text-sm font-medium"
        >
          Type
        </div>
        <div
          role="columnheader"
          className="w-[104px] shrink-0 text-center text-sm font-medium"
        >
          Actions
        </div>
      </div>
      <div key={currentPage}>
        <ItemTableTransaction transactions={transactions} />
      </div>
    </div>
  );
};

export default TableTransaction;
