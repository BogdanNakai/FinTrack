import type { ContextProviderProps, IGoalContext } from "../Context.type";
import { GoalContext } from "./useGoalsContext";
import { useAppSelector } from "@/app/hooks";
import { useMemo, useState } from "react";
import type { TTimePeriod } from "@/types/category.type";
import { useActiveUserId } from "@/hooks/useActiveUserId";
import {
  getGoalProgress,
  getGoalSavedAmount,
  getGoalStatus,
  matchesGoalPeriod,
  type IGoalWithProgress,
} from "@/utils/goals";

const GoalProvider = ({ children }: ContextProviderProps) => {
  const idUser = useActiveUserId();
  const storedGoals = useAppSelector((state) => state.goals.goals);
  const storedTransactions = useAppSelector(
    (state) => state.transactions.transactions,
  );

  const [timePeriod, setTimePeriod] = useState<TTimePeriod>("All Time");
  const [goalStatus, setGoalStatus] = useState("All Status");

  const transactions = useMemo(
    () =>
      storedTransactions.filter(
        (transaction) => transaction.idUser === idUser,
      ),
    [storedTransactions, idUser],
  );

  const goals = useMemo<IGoalWithProgress[]>(
    () =>
      storedGoals
        .filter((goal) => goal.idUser === idUser)
        .map((goal) => {
          const savedAmount = getGoalSavedAmount(goal, transactions);
          const status = getGoalStatus(goal, savedAmount);

          return {
            ...goal,
            savedAmount,
            status,
            progress: getGoalProgress(goal, savedAmount),
          };
        }),
    [storedGoals, transactions, idUser],
  );

  const goalsResult = useMemo(
    () =>
      goals.filter(
        (goal) =>
          matchesGoalPeriod(goal, timePeriod) &&
          (goalStatus === "All Status" || goal.status === goalStatus),
      ),
    [goals, timePeriod, goalStatus],
  );

  const value = useMemo<IGoalContext>(
    () => ({
      goals,
      goalsResult,
      timePeriod,
      setTimePeriod,
      goalStatus,
      setGoalStatus,
    }),
    [goals, goalsResult, timePeriod, goalStatus],
  );

  return <GoalContext.Provider value={value}>{children}</GoalContext.Provider>;
};

export default GoalProvider;
