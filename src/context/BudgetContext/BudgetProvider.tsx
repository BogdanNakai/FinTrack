import type {
  ContextProviderProps,
  IBudgetContext,
  TGetResultListBudget,
  TGetTotalSumBudget,
} from "../Context.type";
import { BudgetContext } from "./useBudgetContext";
import { useAppSelector } from "@/app/hooks";
import { useMemo, useState } from "react";
import dayjs from "dayjs";
import { MONTH_FORMAT } from "@/utils/date";
import { getSpendByCategory } from "@/utils/finance";
import type { IBudgetForm } from "@/types/budget.type";
import { useActiveUserId } from "@/hooks/useActiveUserId";

const getResultListBudget: TGetResultListBudget = (
  budgets,
  spendByCategory,
  targetMonth,
  targetCategory,
) =>
  budgets
    .filter(
      (budget) =>
        budget.month === targetMonth &&
        (targetCategory === "All Categories" ||
          budget.category === targetCategory),
    )
    .map((budget) => ({
      ...budget,
      budgetSpent: spendByCategory[budget.category] ?? 0,
    }));

const getTotalSumBudget: TGetTotalSumBudget = (budgets) =>
  budgets.reduce(
    (accumulator, budget) => {
      accumulator.totalBudget += budget.budgetLimit;
      accumulator.totalSpent += budget.budgetSpent ?? 0;
      return accumulator;
    },
    { totalBudget: 0, totalSpent: 0 },
  );

const BudgetProvider = ({ children }: ContextProviderProps) => {
  const idUser = useActiveUserId();
  const storedBudgets = useAppSelector((state) => state.budgets.budgets);
  const storedTransactions = useAppSelector(
    (state) => state.transactions.transactions,
  );

  const allBudgets = useMemo<IBudgetForm[]>(
    () => storedBudgets.filter((budget) => budget.idUser === idUser),
    [storedBudgets, idUser],
  );
  const transactions = useMemo(
    () =>
      storedTransactions.filter(
        (transaction) => transaction.idUser === idUser,
      ),
    [storedTransactions, idUser],
  );

  const [month, setMonth] = useState(dayjs().format(MONTH_FORMAT));
  const [category, setCategory] = useState("All Categories");
  const lastMonth = dayjs(`${month}-01`)
    .subtract(1, "month")
    .format(MONTH_FORMAT);

  const spentByCategory = useMemo(
    () => getSpendByCategory(transactions, month),
    [transactions, month],
  );
  const spentByCategoryLastMonth = useMemo(
    () => getSpendByCategory(transactions, lastMonth),
    [transactions, lastMonth],
  );

  const resultFilterListBudget = useMemo(
    () => getResultListBudget(allBudgets, spentByCategory, month, category),
    [allBudgets, spentByCategory, month, category],
  );
  const resultFilterListBudgetLastMonth = useMemo(
    () =>
      getResultListBudget(
        allBudgets,
        spentByCategoryLastMonth,
        lastMonth,
        category,
      ),
    [allBudgets, spentByCategoryLastMonth, lastMonth, category],
  );

  const totalBudgetAmountMonth = useMemo(
    () => getTotalSumBudget(resultFilterListBudget),
    [resultFilterListBudget],
  );
  const totalBudgetAmountLastMonth = useMemo(
    () => getTotalSumBudget(resultFilterListBudgetLastMonth),
    [resultFilterListBudgetLastMonth],
  );

  const value = useMemo<IBudgetContext>(
    () => ({
      allBudgets,
      totalBudgetAmountMonth,
      totalBudgetAmountLastMonth,
      resultFilterListBudget,
      category,
      setCategory,
      month,
      setMonth,
    }),
    [
      allBudgets,
      totalBudgetAmountMonth,
      totalBudgetAmountLastMonth,
      resultFilterListBudget,
      category,
      month,
    ],
  );

  return (
    <BudgetContext.Provider value={value}>{children}</BudgetContext.Provider>
  );
};

export default BudgetProvider;
