import ButtonActions from "@/components/buttons/ButtonActions";
import ElementTitleCategory from "@/components/ui/ElementTitleCategory";
import { useMoneyFormatter } from "@/hooks/useMoney";
import type { ITransactionForm } from "@/types/transaction.types";
import dayjs from "dayjs";

interface ITransactionCardListProps {
  transactions: ITransactionForm[];
}

const TransactionCardList = ({ transactions }: ITransactionCardListProps) => {
  const moneyFormatter = useMoneyFormatter();

  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:hidden">
      {transactions.map((transaction) => {
        const isExpense = transaction.type === "Expense";

        return (
          <li
            key={transaction.idRecord}
            className="rounded-xl border border-line bg-white p-4 shadow-card"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p
                  className="truncate text-sm font-medium text-ink"
                  title={transaction.description}
                >
                  {transaction.description}
                </p>
                <div className="pt-1.5 text-sm text-muted">
                  <ElementTitleCategory category={transaction.category} />
                </div>
              </div>
              <p
                className={`shrink-0 text-right text-sm font-semibold tabular-nums ${
                  isExpense ? "text-[#b91c1c]" : "text-[#047857]"
                }`}
              >
                {isExpense ? "−" : "+"}
                {moneyFormatter.format(transaction.amount)}
              </p>
            </div>
            <div className="mt-3 flex items-center justify-between gap-2 border-t border-line pt-3">
              <span className="text-xs text-muted tabular-nums">
                {dayjs(transaction.date).format("D MMM YYYY")}
              </span>
              <span
                className={`inline-flex h-6 items-center rounded-full px-2.5 text-xs font-medium ${
                  isExpense
                    ? "bg-[#fdecec] text-[#b91c1c]"
                    : "bg-[#e6f9ec] text-[#047857]"
                }`}
              >
                {transaction.type}
              </span>
              <ButtonActions
                idRecord={transaction.idRecord}
                entity="transaction"
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default TransactionCardList;
