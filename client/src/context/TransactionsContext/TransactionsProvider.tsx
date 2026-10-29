import { useAppSelector } from "@/app/hooks";
import { TransactionContext } from "./useTransactionsContext";
import { useMemo, useState } from "react";
import type { ContextProviderProps, ITransactionContext } from "../Context.type";
import type { TDateRange, TSortOption } from "@/types/category.type";
import { isDateInRange } from "@/utils/date";
import { sortTransactions } from "@/utils/finance";
import { useActiveUserId } from "@/hooks/useActiveUserId";

const TransactionProvider = ({ children }: ContextProviderProps) => {
  const idUser = useActiveUserId();
  const [dateRange, setDateRange] = useState<TDateRange>("This Month");
  const [transactionType, setTransactionType] = useState("All Type");
  const [sortOption, setSortOption] = useState<TSortOption>("Newest First");

  const allTransactions = useAppSelector(
    (state) => state.transactions.transactions,
  );

  const transactions = useMemo(
    () =>
      allTransactions.filter((transaction) => transaction.idUser === idUser),
    [allTransactions, idUser],
  );

  const resultTransactions = useMemo(() => {
    const filtered = transactions.filter((transaction) => {
      const matchesType =
        transactionType === "All Type" ||
        transaction.type === transactionType;

      return matchesType && isDateInRange(transaction.date, dateRange);
    });

    return sortTransactions(filtered, sortOption);
  }, [transactions, transactionType, dateRange, sortOption]);

  const value = useMemo<ITransactionContext>(
    () => ({
      transactions,
      resultTransactions,
      dateRange,
      transactionType,
      sortOption,
      setTransactionType,
      setDateRange,
      setSortOption,
    }),
    [transactions, resultTransactions, dateRange, transactionType, sortOption],
  );

  return (
    <TransactionContext.Provider value={value}>
      {children}
    </TransactionContext.Provider>
  );
};

export default TransactionProvider;
