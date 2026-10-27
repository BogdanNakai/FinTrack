import BudgetProvider from "../BudgetContext/BudgetProvider";
import type { ContextProviderProps } from "../Context.type";
import GoalProvider from "../GoalContext/GoalProvider";
import { ContextProvider } from "../ModalContext/ModalProvider";
import TransactionProvider from "../TransactionsContext/TransactionsProvider";
import DeleteConfirmModal from "@/components/modal/DeleteConfirmModal";
import ModalHost from "@/components/modal/ModalHost";
import Toast from "@/components/message/Toast";

const AppProvider = ({ children }: ContextProviderProps) => {
  return (
    <GoalProvider>
      <BudgetProvider>
        <TransactionProvider>
          <ContextProvider>
            {children}
            <ModalHost />
            <DeleteConfirmModal />
            <Toast />
          </ContextProvider>
        </TransactionProvider>
      </BudgetProvider>
    </GoalProvider>
  );
};

export default AppProvider;
