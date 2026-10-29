import type { TCategory, TCurrency, TStatusGoal } from "./category.type";

export interface IGoalForm {
  idUser: string;
  currency: TCurrency;
  idRecord: string;
  goalName: string;
  targetAmount: number;
  savedAmount: number;
  startDate: string;
  endDate: string;
  category: TCategory;
  status: TStatusGoal;
}

export interface IGoals {
  goals: IGoalForm[];
}

export type TOnSubmitFormGoal = (data: IGoalForm) => void;
