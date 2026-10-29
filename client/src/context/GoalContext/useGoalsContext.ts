import { createContext } from "react";
import type { IGoalContext } from "../Context.type";

export const GoalContext = createContext<IGoalContext>({
  goals: [],
  goalsResult: [],
  timePeriod: "All Time",
  setTimePeriod: () => undefined,
  goalStatus: "All Status",
  setGoalStatus: () => undefined,
});
