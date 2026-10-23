import { createContext } from "react";
import type { IGoalContext } from "../Context.type";

export const GoalContext = createContext<IGoalContext>({
  goals: [],
  goalsResult: [],
  timePeriod: "",
  setTimePeriod: () => undefined,
  goalStatus: "",
  setGoalStatus: () => undefined,
});
