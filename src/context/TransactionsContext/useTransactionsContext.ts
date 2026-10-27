import { createContext } from "react";
import type { ITransactionContext } from "../Context.type";

export const TransactionContext = createContext<ITransactionContext>({
  transactions: [],
  resultTransactions: [],
  dateRange: "This Month",
  transactionType: "All Type",
  sortOption: "Newest First",
  setTransactionType: () => undefined,
  setDateRange: () => undefined,
  setSortOption: () => undefined,
});
