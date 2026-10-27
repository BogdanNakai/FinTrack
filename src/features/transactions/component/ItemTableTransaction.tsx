import ButtonActions from "@/components/buttons/ButtonActions";
import ElementTitleCategory from "@/components/ui/ElementTitleCategory";
import { useMoneyFormatter } from "@/hooks/useMoney";
import type { ITransactionForm } from "@/types/transaction.types";
import dayjs from "dayjs";

interface IItemTableTransactionProps {
  transactions: ITransactionForm[];
}

const ItemTableTransaction = ({
  transactions,
}: IItemTableTransactionProps) => {
  const moneyFormatter = useMoneyFormatter();

  return (
    <>
      {transactions.map((transaction) => {
        const isExpense = transaction.type === "Expense";

        return (
          <div
            key={transaction.idRecord}
            role="row"
            className="flex min-h-14 items-center gap-4 border-b border-line px-4 text-ink transition-colors last:border-b-0 hover:bg-[#f8fafc]"
          >
            <div role="cell" className="w-[104px] shrink-0 text-sm tabular-nums">
              {dayjs(transaction.date).format("D MMM YYYY")}
            </div>
            <div
              role="cell"
              className="w-[150px] shrink-0 min-w-0 text-sm"
            >
              <ElementTitleCategory category={transaction.category} />
            </div>
            <div
              role="cell"
              className="min-w-0 flex-1 truncate text-sm"
              title={transaction.description}
            >
              {transaction.description}
            </div>
            <div
              role="cell"
              className={`w-[110px] shrink-0 text-right text-sm font-medium tabular-nums ${
                isExpense ? "text-[#b91c1c]" : "text-[#047857]"
              }`}
            >
              {isExpense ? "−" : "+"}
              {moneyFormatter.format(transaction.amount)}
            </div>
            <div role="cell" className="w-[96px] shrink-0 text-center text-sm">
              <span
                className={`inline-flex h-7 w-20 items-center justify-center rounded-full text-xs ${
                  isExpense
                    ? "bg-[#fdecec] text-[#b91c1c]"
                    : "bg-[#e6f9ec] text-[#047857]"
                }`}
              >
                {transaction.type}
              </span>
            </div>
            <div
              role="cell"
              className="flex w-[104px] shrink-0 justify-center"
            >
              <ButtonActions
                idRecord={transaction.idRecord}
                entity="transaction"
              />
            </div>
          </div>
        );
      })}
    </>
  );
};

export default ItemTableTransaction;
