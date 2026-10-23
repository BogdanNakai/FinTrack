import { getStorage } from "@/services/localStorage";
import type { ContextProviderProps, IGoalContext } from "../Context.type";
import { GoalContext } from "./useGoalsContext";
import { STORAGE_KEYS } from "@/services/storageKeys";
import { useAppSelector } from "@/app/hooks";
import dayjs from "dayjs";
import { useState } from "react";

const GoalProvider = ({ children }: ContextProviderProps) => {
  const idUser = getStorage(STORAGE_KEYS.ACTIVE_USER_ID, "");
  const goals = useAppSelector((state) => state.goals.goals).filter(
    (goal) => goal.idUser === idUser,
  );
  const transaction = useAppSelector(
    (state) => state.transactions.transactions,
  ).filter((transaction) => transaction.idUser === idUser);
  const [timePeriod, setTimePeriod] = useState("");
  const [goalStatus, setGoalStatus] = useState("");

  const goalsAccumulationSum = goals.map((goal) => {
    const goalTrans = transaction.filter(
      (trans) =>
        trans.type === "Income" &&
        trans.category === goal.category &&
        dayjs(trans.date).isBetween(goal.startDate, goal.endDate, "day", "[]"),
    );
    const goalTransAmount = goalTrans.reduce((acc, current) => {
      acc = (acc ?? 0) + current.amount;
      return acc;
    }, 0);

    return {
      ...goal,
      savedAmount: goalTransAmount,
    };
  });

  const goalsResult = goalsAccumulationSum.filter((goal) => { 
    const durationDays = dayjs(goal.endDate).diff(goal.startDate, "day");

    const goalFilterPeriod =
      timePeriod === "Weekly"
        ? durationDays >= 1 && durationDays <= 29
        : timePeriod === "Monthly"
          ? durationDays >= 30 && durationDays <= 60
          : timePeriod === "Quarterly"
            ? durationDays >= 61 && durationDays <= 180
            : timePeriod === "Yearly"
              ? durationDays >= 181 && durationDays <= Infinity
              : true;    

    const goalFilterStatus =
      goalStatus === "Ongoing"
        ? goal.status === "Ongoing"
        : goalStatus === "Completed"
          ? goal.status === "Completed"
          : true;

    return goalFilterPeriod && goalFilterStatus;
  });

  const value: IGoalContext = {
    goals,
    goalsResult,
    timePeriod,
    setTimePeriod,
    goalStatus,
    setGoalStatus,
  };

  return <GoalContext.Provider value={value}>{children}</GoalContext.Provider>;
};

export default GoalProvider;
