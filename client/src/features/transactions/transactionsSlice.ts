import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { getStorage } from "@/services/localStorage";
import { STORAGE_KEYS } from "@/services/storageKeys";
import type { TCurrency } from "@/types/category.type";
import type {
  ITransactionForm,
  ITransactions,
} from "@/types/transaction.types";

const { TRANSACTIONS } = STORAGE_KEYS;

type TStoredTransactions = ITransactionForm[] | ITransactions | null;

const normalizeTransaction = (
  transaction: ITransactionForm,
): ITransactionForm => {
  const legacyCurrency = (
    transaction as unknown as { valute?: TCurrency }
  ).valute;

  return {
    ...transaction,
    currency: transaction.currency ?? legacyCurrency ?? "INR",
  };
};

const storedTransactions = getStorage<TStoredTransactions>(TRANSACTIONS, null);
const storedList = Array.isArray(storedTransactions)
  ? storedTransactions
  : (storedTransactions?.transactions ?? []);

const initialState: ITransactions = {
  transactions: storedList.map(normalizeTransaction),
};

export const transactionsSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    addTransaction: (state, action: PayloadAction<ITransactionForm>) => {
      state.transactions.push(action.payload);
      
    },
    deleteTransaction: (state, action: PayloadAction<string>) => {
      state.transactions = state.transactions.filter(
        (transaction) => transaction.idRecord !== action.payload,
      );
    },
    editTransaction: (state, action: PayloadAction<ITransactionForm>) => {
      state.transactions = state.transactions.map((transaction) =>
        transaction.idRecord === action.payload.idRecord
          ? action.payload
          : transaction,
      );
    },
    resetTransactions: (state) => {
      state.transactions = [];
    },
    clearUserTransactions: (state, action: PayloadAction<string>) => {
      state.transactions = state.transactions.filter(
        (transaction) => transaction.idUser !== action.payload,
      );
    },
  },
});

export default transactionsSlice.reducer;

export const {
  addTransaction,
  deleteTransaction,
  editTransaction,
  resetTransactions,
  clearUserTransactions,
} = transactionsSlice.actions;
