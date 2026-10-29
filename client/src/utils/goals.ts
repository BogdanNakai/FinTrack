import dayjs from "dayjs";
import isBetween from "dayjs/plugin/isBetween";
import type { IGoalForm } from "@/types/goals.types";
import type { ITransactionForm } from "@/types/transaction.types";
import type { TStatusGoal } from "@/types/category.type";
import { getDurationInDays } from "./date";

dayjs.extend(isBetween);

export interface IGoalWithProgress extends IGoalForm {
  progress: number;
}

export const getGoalSavedAmount = (
  goal: IGoalForm,
  transactions: ITransactionForm[],
): number => {
  const autoSaved = transactions
    .filter(
      (transaction) =>
        transaction.type === "Income" &&
        transaction.category === goal.category &&
        dayjs(transaction.date).isBetween(
          dayjs(goal.startDate),
          dayjs(goal.endDate),
          "day",
          "[]",
        ),
    )
    .reduce((total, transaction) => total + transaction.amount, 0);

  return goal.savedAmount + autoSaved;
};

export const getGoalStatus = (
  goal: IGoalForm,
  savedAmount: number,
): TStatusGoal =>
  goal.targetAmount > 0 && savedAmount >= goal.targetAmount
    ? "Completed"
    : "Ongoing";

export const getGoalProgress = (goal: IGoalForm, savedAmount: number): number => {
  if (goal.targetAmount <= 0) return 0;

  return Math.min(Math.round((savedAmount / goal.targetAmount) * 100), 100);
};

export const matchesGoalPeriod = (goal: IGoalForm, period: string): boolean => {
  if (period === "All Time") return true;

  const duration = getDurationInDays(goal.startDate, goal.endDate);

  switch (period) {
    case "Weekly":
      return duration >= 0 && duration <= 29;
    case "Monthly":
      return duration >= 30 && duration <= 60;
    case "Quarterly":
      return duration >= 61 && duration <= 180;
    case "Yearly":
      return duration >= 181;
    default:
      return true;
  }
};

export const getGoalStatusBreakdown = (goals: IGoalWithProgress[]) => {
  const total = goals.length;

  if (total === 0) return [];

  const completed = goals.filter((goal) => goal.status === "Completed").length;

  return [
    {
      label: "Ongoing",
      value: Math.round(((total - completed) / total) * 1000) / 10,
      color: "#00B894",
      darkColor: "#00B08D",
    },
    {
      label: "Completed",
      value: Math.round((completed / total) * 1000) / 10,
      color: "#22C55E",
      darkColor: "#1AD860",
    },
  ].filter((item) => item.value > 0);
};
