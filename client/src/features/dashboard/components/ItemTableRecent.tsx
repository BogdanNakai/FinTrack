import { useMoneyFormatter } from "@/hooks/useMoney";
import type { ITransactionForm } from "@/types/transaction.types";
import dayjs from "dayjs";

interface IItemTableRecentProps {
  transactions: ITransactionForm[];
}

const ItemTableRecent = ({ transactions }: IItemTableRecentProps) => {
  const moneyFormatter = useMoneyFormatter();

  return (
    <>
      {transactions.map((transaction) => {
        const isExpense = transaction.type === "Expense";

        return (
          <div
            key={transaction.idRecord}
            role="row"
            className="flex items-center border-b border-line px-3 py-3 transition-colors last:border-b-0 hover:bg-[#f8fafc]"
          >
            <p
              role="cell"
              className="flex-[0_0_36%] min-w-0 truncate pr-3 text-sm text-ink"
              title={transaction.description}
            >
              {transaction.description}
            </p>
            <p
              role="cell"
              className="flex-[0_0_24%] truncate pr-3 text-sm text-muted"
            >
              {transaction.category}
            </p>
            <p
              role="cell"
              className="flex-[0_0_24%] text-sm text-muted tabular-nums"
            >
              {dayjs(transaction.date).format("D MMM YYYY")}
            </p>
            <p
              role="cell"
              className={`flex-[0_0_16%] text-right text-sm font-medium tabular-nums ${
                isExpense ? "text-[#b91c1c]" : "text-[#047857]"
              }`}
            >
              {isExpense ? "−" : "+"}
              {moneyFormatter.format(transaction.amount)}
            </p>
          </div>
        );
      })}
    </>
  );
};

export default ItemTableRecent;
