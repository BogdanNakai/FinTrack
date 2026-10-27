import { createContext } from "react";
import type { IBudgetContext } from "../Context.type";

export const BudgetContext = createContext<IBudgetContext>({
  allBudgets: [],
  resultFilterListBudget: [],
  category: "All Categories",
  setCategory: () => undefined,
  month: "",
  setMonth: () => undefined,
  totalBudgetAmountMonth: { totalBudget: 0, totalSpent: 0 },
  totalBudgetAmountLastMonth: { totalBudget: 0, totalSpent: 0 },
});
