import { useContext } from "react";
import { useForm } from "react-hook-form";
import Modal from "./Modal";
import ButtonPrimary from "../buttons/ButtonPrimary";
import ButtonSecondary from "../buttons/ButtonSecondary";
import InputMoney from "../form/InputMoney";
import { ModalContext } from "@/context/ModalContext/useModalContext";
import { useActions } from "@/hooks/useActions";
import { useActiveUserId } from "@/hooks/useActiveUserId";
import { useAppSelector } from "@/app/hooks";
import { useMoneyFormatter } from "@/hooks/useMoney";
import { getGoalSavedAmount } from "@/utils/goals";

interface IFundsForm {
  amount: number;
}

const ModalAddFunds = () => {
  const { editId, closeModal, showNotification } = useContext(ModalContext);
  const { editGoal } = useActions();
  const idUser = useActiveUserId();
  const moneyFormatter = useMoneyFormatter();
  const storedGoals = useAppSelector((state) => state.goals.goals);
  const storedTransactions = useAppSelector(
    (state) => state.transactions.transactions,
  );

  const goal = storedGoals.find(
    (item) => item.idUser === idUser && item.idRecord === editId,
  );
  const transactions = storedTransactions.filter(
    (item) => item.idUser === idUser,
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<IFundsForm>({ mode: "onSubmit" });

  const savedAmount = goal ? getGoalSavedAmount(goal, transactions) : 0;
  const remaining = goal ? Math.max(goal.targetAmount - savedAmount, 0) : 0;

  const onSubmit = (data: IFundsForm) => {
    if (!goal) {
      showNotification("failed", "Goal was not found.");
      closeModal();
      return;
    }

    editGoal({
      ...goal,
      savedAmount: Math.round((goal.savedAmount + data.amount) * 100) / 100,
    });
    closeModal();
    showNotification(
      "success",
      `Added ${moneyFormatter.format(data.amount)} to "${goal.goalName}".`,
    );
  };

  return (
    <Modal title="Add Funds" onClose={closeModal} widthClass="max-w-[440px]">
      {!goal ? (
        <p className="text-sm text-muted">
          This goal could not be found. It may have been deleted.
        </p>
      ) : (
        <form className="grid gap-3.5" onSubmit={handleSubmit(onSubmit)}>
          <div className="rounded-lg bg-canvas p-3 text-sm text-muted">
            <p className="font-medium text-ink">{goal.goalName}</p>
            <p className="pt-1 text-xs">
              {moneyFormatter.format(savedAmount)} saved of{" "}
              {moneyFormatter.format(goal.targetAmount)}
              {remaining > 0
                ? ` · ${moneyFormatter.format(remaining)} to go`
                : " · Goal reached"}
            </p>
          </div>
          <InputMoney
            name="amount"
            register={register}
            type="number"
            placeholder="Amount"
            errors={errors.amount}
          />
          <div className="flex items-center justify-end gap-3 pt-1">
            <ButtonSecondary type="button" textButton="Cancel" />
            <ButtonPrimary
              type="submit"
              textButton={isSubmitting ? "Adding…" : "Add Funds"}
              disabled={isSubmitting}
              loading={isSubmitting}
            />
          </div>
        </form>
      )}
    </Modal>
  );
};

export default ModalAddFunds;
