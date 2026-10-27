import { Link } from "react-router-dom";
import { TransactionContext } from "@/context/TransactionsContext/useTransactionsContext";
import { ModalContext } from "@/context/ModalContext/useModalContext";
import { useMoneyFormatter } from "@/hooks/useMoney";
import { sortTransactions } from "@/utils/finance";
import { useContext } from "react";
import dayjs from "dayjs";
import EmptyState from "@/components/ui/EmptyState";
import SectionCard from "@/components/layout/SectionCard";
import ItemTableRecent from "./ItemTableRecent";

const TableRecentTransactions = () => {
  const { transactions } = useContext(TransactionContext);
  const { openAddModal } = useContext(ModalContext);
  const moneyFormatter = useMoneyFormatter();
  const recentTransactions = sortTransactions(
    transactions,
    "Newest First",
  ).slice(0, 5);

  return (
    <SectionCard
      title="Recent Transactions"
      action={
        <Link
          to="/transactions"
          className="rounded text-sm font-medium text-brand transition hover:text-brand-hover hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
        >
          View All
        </Link>
      }
      bodyClassName="px-4 pb-4 md:px-6 md:pb-6"
    >
      {recentTransactions.length === 0 ? (
        <EmptyState
          title="No transactions yet"
          description="Add your first income or expense to see it here."
          actionLabel="Add Transaction"
          onAction={() => openAddModal("transaction")}
        />
      ) : (
        <>
          <ul className="grid gap-2 md:hidden">
            {recentTransactions.map((transaction) => {
              const isExpense = transaction.type === "Expense";

              return (
                <li
                  key={transaction.idRecord}
                  className="flex items-start justify-between gap-3 rounded-lg border border-line p-3"
                >
                  <div className="min-w-0">
                    <p
                      className="truncate text-sm font-medium text-ink"
                      title={transaction.description}
                    >
                      {transaction.description}
                    </p>
                    <p className="pt-1 text-xs text-muted">
                      {transaction.category} ·{" "}
                      {dayjs(transaction.date).format("D MMM YYYY")}
                    </p>
                  </div>
                  <p
                    className={`shrink-0 text-sm font-medium tabular-nums ${
                      isExpense ? "text-[#b91c1c]" : "text-[#047857]"
                    }`}
                  >
                    {isExpense ? "−" : "+"}
                    {moneyFormatter.format(transaction.amount)}
                  </p>
                </li>
              );
            })}
          </ul>

          <div
            className="hidden w-full overflow-x-auto md:block"
            tabIndex={0}
            role="region"
            aria-label="Recent transactions table, scroll horizontally to see all columns"
          >
            <div role="table" aria-label="Recent transactions" className="min-w-[640px]">
              <div
                role="row"
                className="flex items-center rounded-t-lg border-b border-line bg-[#f1f5f9] px-3 py-3"
              >
                <p
                  role="columnheader"
                  className="flex-[0_0_36.84%] text-sm font-medium text-muted"
                >
                  Transaction
                </p>
                <p
                  role="columnheader"
                  className="flex-[0_0_23.68%] text-sm font-medium text-muted"
                >
                  Category
                </p>
                <p
                  role="columnheader"
                  className="flex-[0_0_23.68%] text-sm font-medium text-muted"
                >
                  Date
                </p>
                <p
                  role="columnheader"
                  className="flex-[0_0_18.42%] text-right text-sm font-medium text-muted"
                >
                  Amount
                </p>
              </div>
              <ItemTableRecent transactions={recentTransactions} />
            </div>
          </div>
        </>
      )}
    </SectionCard>
  );
};

export default TableRecentTransactions;
