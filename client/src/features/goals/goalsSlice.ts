import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { getStorage } from "@/services/localStorage";
import { STORAGE_KEYS } from "@/services/storageKeys";
import type { TCurrency } from "@/types/category.type";
import type { IGoalForm, IGoals } from "@/types/goals.types";

const { GOALS } = STORAGE_KEYS;

type TStoredGoals = IGoalForm[] | IGoals | null;

const normalizeGoal = (goal: IGoalForm): IGoalForm => {
  const legacyCurrency = (goal as unknown as { valute?: TCurrency }).valute;

  return {
    ...goal,
    currency: goal.currency ?? legacyCurrency ?? "INR",
    savedAmount: goal.savedAmount ?? 0,
    status: goal.status ?? "Ongoing",
  };
};

const storedGoals = getStorage<TStoredGoals>(GOALS, null);
const storedList = Array.isArray(storedGoals)
  ? storedGoals
  : (storedGoals?.goals ?? []);

const initialState: IGoals = {
  goals: storedList.map(normalizeGoal),
};

export const goalsSlice = createSlice({
  name: "goals",
  initialState,
  reducers: {
    addGoal: (state, action: PayloadAction<IGoalForm>) => {
      state.goals.push(action.payload);
    },
    deleteGoal: (state, action: PayloadAction<string>) => {
      state.goals = state.goals.filter(
        (goal) => goal.idRecord !== action.payload,
      );
    },
    editGoal: (state, action: PayloadAction<IGoalForm>) => {
      state.goals = state.goals.map((goal) =>
        goal.idRecord === action.payload.idRecord ? action.payload : goal,
      );
    },
    resetGoals: (state) => {
      state.goals = [];
    },
    clearUserGoals: (state, action: PayloadAction<string>) => {
      state.goals = state.goals.filter((goal) => goal.idUser !== action.payload);
    },
  },
});

export default goalsSlice.reducer;

export const {
  addGoal,
  deleteGoal,
  editGoal,
  resetGoals,
  clearUserGoals,
} = goalsSlice.actions;
