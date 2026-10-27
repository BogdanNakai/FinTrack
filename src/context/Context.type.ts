import type { IBudgetForm } from "@/types/budget.type";
import type { TCategory, TDateRange, TSortOption, TTimePeriod } from "@/types/category.type";
import type { IGoalWithProgress } from "@/utils/goals";
import type { ITransactionForm } from "@/types/transaction.types";

export type ModalEntity = "transaction" | "budget" | "goal" | "goalFunds";

export type ModalMode = "add" | "edit";

export type NotificationType = "success" | "failed";

export interface INotification {
  type: NotificationType;
  text: string;
}

export interface IModalContextValue {
  entity: ModalEntity | null;
  mode: ModalMode;
  editId: string;
  deleteEntity: ModalEntity | null;
  deleteId: string;
  notification: INotification | null;
  openAddModal: (entity: ModalEntity) => void;
  openEditModal: (entity: ModalEntity, idRecord: string) => void;
  closeModal: () => void;
  openDeleteModal: (entity: ModalEntity, idRecord: string) => void;
  closeDeleteModal: () => void;
  showNotification: (type: NotificationType, text: string) => void;
  dismissNotification: () => void;
}

export interface ITransactionContext {
  transactions: ITransactionForm[];
  resultTransactions: ITransactionForm[];
  dateRange: TDateRange;
  transactionType: string;
  sortOption: TSortOption;
  setTransactionType: (value: string) => void;
  setDateRange: (value: TDateRange) => void;
  setSortOption: (value: TSortOption) => void;
}

export interface IBudgetContext {
  allBudgets: IBudgetForm[];
  resultFilterListBudget: IBudgetForm[];
  category: string;
  setCategory: (value: string) => void;
  month: string;
  setMonth: (value: string) => void;
  totalBudgetAmountMonth: {
    totalBudget: number;
    totalSpent: number;
  };
  totalBudgetAmountLastMonth: {
    totalBudget: number;
    totalSpent: number;
  };
}

export interface IGoalContext {
  goals: IGoalWithProgress[];
  goalsResult: IGoalWithProgress[];
  timePeriod: TTimePeriod;
  setTimePeriod: (value: TTimePeriod) => void;
  goalStatus: string;
  setGoalStatus: (value: string) => void;
}

export type ContextProviderProps = {
  children: React.ReactNode;
};

export type TGetResultListBudget = (
  budgets: IBudgetForm[],
  spendByCategory: Partial<Record<TCategory, number>>,
  month: string,
  category: string,
) => IBudgetForm[];

export type TGetTotalSumBudget = (budgets: IBudgetForm[]) => {
  totalBudget: number;
  totalSpent: number;
};
