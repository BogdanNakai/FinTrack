import type { ITransactionForm } from "@/types/transaction.types";
import type { TType } from "@/types/category.type";
import { getMonthKey, getLastSixMonthLabels, getLastSixMonths } from "./date";
import { getCategoryColor } from "@/constants/app";

export interface ITotals {
  income: number;
  expense: number;
  balance: number;
}

export const getTotals = (transactions: ITransactionForm[]): ITotals => {
  const totals = transactions.reduce(
    (accumulator, transaction) => {
      if (transaction.type === "Income") {
        accumulator.income += transaction.amount;
      } else {
        accumulator.expense += transaction.amount;
      }

      return accumulator;
    },
    { income: 0, expense: 0 },
  );

  return {
    ...totals,
    balance: totals.income - totals.expense,
  };
};

export const getTotalsByType = (
  transactions: ITransactionForm[],
  type: TType,
): number =>
  transactions
    .filter((transaction) => transaction.type === type)
    .reduce((total, transaction) => total + transaction.amount, 0);

export const getTransactionsForMonth = (
  transactions: ITransactionForm[],
  month: string,
): ITransactionForm[] =>
  transactions.filter((transaction) => getMonthKey(transaction.date) === month);

export const getPercentChange = (current: number, previous: number): number => {
  if (previous === 0) {
    return current === 0 ? 0 : 100;
  }

  if (previous < 0) {
    return Math.round(((current - previous) / Math.abs(previous)) * 100);
  }

  return Math.round(((current - previous) / previous) * 100);
};

export const getMonthlySeries = (
  transactions: ITransactionForm[],
  endMonth: string,
): { labels: string[]; income: number[]; expense: number[] } => {
  const months = getLastSixMonths(endMonth);

  return {
    labels: getLastSixMonthLabels(endMonth),
    income: months.map((month) =>
      getTotalsByType(getTransactionsForMonth(transactions, month), "Income"),
    ),
    expense: months.map((month) =>
      getTotalsByType(getTransactionsForMonth(transactions, month), "Expense"),
    ),
  };
};

export const getMonthlyBudgetSeries = (
  budgets: Array<{ month: string; budgetLimit: number }>,
  transactions: ITransactionForm[],
  endMonth: string,
): { labels: string[]; budget: number[]; spending: number[] } => {
  const months = getLastSixMonths(endMonth);

  return {
    labels: getLastSixMonthLabels(endMonth),
    budget: months.map((month) =>
      budgets
        .filter((budget) => budget.month === month)
        .reduce((total, budget) => total + budget.budgetLimit, 0),
    ),
    spending: months.map((month) =>
      getTotalsByType(getTransactionsForMonth(transactions, month), "Expense"),
    ),
  };
};

export interface IBreakdownItem {
  label: string;
  value: number;
  color: string;
  darkColor: string;
}

export const getCategoryAmounts = (
  transactions: ITransactionForm[],
  type: TType,
): Array<{ label: string; amount: number }> => {
  const amounts = transactions
    .filter((transaction) => transaction.type === type)
    .reduce<Record<string, number>>((accumulator, transaction) => {
      accumulator[transaction.category] =
        (accumulator[transaction.category] ?? 0) + transaction.amount;
      return accumulator;
    }, {});

  return Object.entries(amounts)
    .map(([label, amount]) => ({ label, amount }))
    .sort((first, second) => second.amount - first.amount);
};

export const getExpenseBreakdown = (
  transactions: ITransactionForm[],
): IBreakdownItem[] => {
  const amounts = getCategoryAmounts(transactions, "Expense");
  const total = amounts.reduce((sum, item) => sum + item.amount, 0);

  if (total === 0) return [];

  return amounts.map(({ label, amount }) => {
    const category = label as ITransactionForm["category"];

    return {
      label,
      value: Math.round((amount / total) * 1000) / 10,
      ...getCategoryColor(category),
    };
  });
};

export const getBudgetAllocation = (
  budgets: Array<{ category: string; budgetLimit: number }>,
): IBreakdownItem[] => {
  const total = budgets.reduce((sum, budget) => sum + budget.budgetLimit, 0);

  if (total === 0) return [];

  const amounts = budgets.reduce<Record<string, number>>((accumulator, budget) => {
    accumulator[budget.category] =
      (accumulator[budget.category] ?? 0) + budget.budgetLimit;
    return accumulator;
  }, {});

  return Object.entries(amounts)
    .sort(([, firstAmount], [, secondAmount]) => secondAmount - firstAmount)
    .map(([label, amount]) => {
      const category = label as ITransactionForm["category"];

      return {
        label,
        value: Math.round((amount / total) * 1000) / 10,
        ...getCategoryColor(category),
      };
    });
};

export const getSpendByCategory = (
  transactions: ITransactionForm[],
  month: string,
): Partial<Record<ITransactionForm["category"], number>> =>
  getTransactionsForMonth(transactions, month)
    .filter((transaction) => transaction.type === "Expense")
    .reduce<Partial<Record<ITransactionForm["category"], number>>>(
      (accumulator, transaction) => {
        accumulator[transaction.category] =
          (accumulator[transaction.category] ?? 0) + transaction.amount;
        return accumulator;
      },
      {},
    );

export const sortTransactions = (
  transactions: ITransactionForm[],
  sortOption: string,
): ITransactionForm[] => {
  const sorted = [...transactions];

  switch (sortOption) {
    case "Oldest First":
      return sorted.sort(
        (first, second) =>
          new Date(first.date).getTime() - new Date(second.date).getTime(),
      );
    case "Highest Amount":
      return sorted.sort((first, second) => second.amount - first.amount);
    case "Lowest Amount":
      return sorted.sort((first, second) => first.amount - second.amount);
    case "Newest First":
    default:
      return sorted.sort(
        (first, second) =>
          new Date(second.date).getTime() - new Date(first.date).getTime(),
      );
  }
};
