import { configureStore } from "@reduxjs/toolkit";
import transactionsReducer from "@/features/transactions/transactionsSlice";
import budgetsReducer from "@/features/budget/budgetsSlice";
import goalsReducer from "@/features/goals/goalsSlice";
import { setStorage } from "@/services/localStorage";
import { STORAGE_KEYS } from "@/services/storageKeys";

export const store = configureStore({
  reducer: {
    transactions: transactionsReducer,
    budgets: budgetsReducer,
    goals: goalsReducer,
  },
});

let previousState = store.getState();

store.subscribe(() => {
  const state = store.getState();

  if (state.transactions !== previousState.transactions) {
    setStorage(STORAGE_KEYS.TRANSACTIONS, state.transactions.transactions);
  }

  if (state.budgets !== previousState.budgets) {
    setStorage(STORAGE_KEYS.BUDGETS, state.budgets.budgets);
  }

  if (state.goals !== previousState.goals) {
    setStorage(STORAGE_KEYS.GOALS, state.goals.goals);
  }

  previousState = state;
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
