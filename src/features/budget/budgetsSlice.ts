import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { getStorage } from "@/services/localStorage";
import { STORAGE_KEYS } from "@/services/storageKeys";
import type { IBudgetForm, IBudgets } from "@/types/budget.type";

const { BUDGETS } = STORAGE_KEYS;

type TStoredBudgets = IBudgetForm[] | IBudgets | null;

const storedBudgets = getStorage<TStoredBudgets>(BUDGETS, null);
const storedList = Array.isArray(storedBudgets)
  ? storedBudgets
  : (storedBudgets?.budgets ?? []);

const initialState: IBudgets = {
  budgets: storedList.map((budget) => ({
    ...budget,
    budgetSpent: budget.budgetSpent ?? 0,
  })),
};

export const budgetsSlice = createSlice({
  name: "budgets",
  initialState,
  reducers: {
    addBudget: (state, action: PayloadAction<IBudgetForm>) => {
      state.budgets.push(action.payload);
    },
    deleteBudget: (state, action: PayloadAction<string>) => {
      state.budgets = state.budgets.filter(
        (budget) => budget.idRecord !== action.payload,
      );
    },
    editBudget: (state, action: PayloadAction<IBudgetForm>) => {
      state.budgets = state.budgets.map((budget) =>
        budget.idRecord === action.payload.idRecord ? action.payload : budget,
      );
    },
    resetBudgets: (state) => {
      state.budgets = [];
    },
    clearUserBudgets: (state, action: PayloadAction<string>) => {
      state.budgets = state.budgets.filter(
        (budget) => budget.idUser !== action.payload,
      );
    },
  },
});

export default budgetsSlice.reducer;

export const {
  addBudget,
  deleteBudget,
  editBudget,
  resetBudgets,
  clearUserBudgets,
} = budgetsSlice.actions;
