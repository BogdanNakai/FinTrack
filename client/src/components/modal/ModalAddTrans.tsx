import { categoryOptions, transactionTypeOptions } from "@/constants/app";
import ButtonPrimary from "../buttons/ButtonPrimary";
import ButtonSecondary from "../buttons/ButtonSecondary";
import InputData from "../form/InputData";
import InputMoney from "../form/InputMoney";
import InputPopap from "../form/InputPopap";
import { useForm, useWatch } from "react-hook-form";
import { useActions } from "@/hooks/useActions";
import SelectForm from "../form/SelectForm";
import { getStorage } from "@/services/localStorage";
import { STORAGE_KEYS } from "@/services/storageKeys";
import type {
  ITransactionForm,
  TOnSubmitFormTransaction,
} from "@/types/transaction.types";
import { useContext, useEffect } from "react";
import { ModalContext } from "@/context/ModalContext/useModalContext";
import dayjs from "dayjs";
import { TransactionContext } from "@/context/TransactionsContext/useTransactionsContext";
import { usePreferredCurrency } from "@/hooks/useMoney";
import { createId } from "@/utils/id";
import { DATE_FORMAT } from "@/utils/date";
import Modal from "./Modal";

const ModalAddTrans = () => {
  const { addTransaction, editTransaction } = useActions();
  const { mode, editId, closeModal, showNotification } =
    useContext(ModalContext);
  const { transactions } = useContext(TransactionContext);
  const preferredCurrency = usePreferredCurrency();
  const transaction = transactions.find((item) => item.idRecord === editId);
  const isEdit = mode === "edit";

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ITransactionForm>({
    mode: "onSubmit",
    defaultValues: {
      date: dayjs().format(DATE_FORMAT),
      type: "Expense",
    },
  });

  const onSubmit: TOnSubmitFormTransaction = (data) => {
    const idUser = getStorage(STORAGE_KEYS.ACTIVE_USER_ID, "");

    if (!idUser) {
      showNotification("failed", "Please sign in again.");
      return;
    }

    if (isEdit && !transaction) {
      showNotification("failed", "Transaction was not found.");
      closeModal();
      return;
    }

    const payload: ITransactionForm = {
      ...data,
      idUser,
      idRecord: transaction?.idRecord ?? createId("transaction"),
      currency: transaction?.currency ?? preferredCurrency,
    };    

    try {
      if (isEdit) {
        editTransaction(payload);
      } else {
        addTransaction(payload);
      }

      reset();
      closeModal();
      showNotification(
        "success",
        isEdit
          ? "Transaction updated successfully!"
          : "Transaction added successfully!",
      );
    } catch {
      showNotification("failed", "Failed to save transaction. Please try again.");
    }
  };

  const transactionType = useWatch({ control, name: "type" });

  useEffect(() => {
    if (!isEdit || !transaction) return;

    reset({
      category: transaction.category,
      date: transaction.date,
      description: transaction.description,
      amount: transaction.amount,
      type: transaction.type,
    });
  }, [isEdit, reset, transaction]);

  return (
    <Modal
      title={isEdit ? "Edit Transaction" : "Add Transaction"}
      onClose={closeModal}
      widthClass="max-w-[640px]"
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid h-auto grid-cols-1 gap-3.5"
      >
        <InputData name="date" control={control} placeholder="Date" />
        <InputPopap
          register={register}
          name="description"
          placeholder="Description"
          type="text"
          errors={errors.description}
        />
        <SelectForm
          options={categoryOptions}
          name="category"
          label="Category"
          control={control}
          errors={errors.category}
        />
        <SelectForm
          options={transactionTypeOptions}
          name="type"
          label="Type"
          control={control}
          errors={errors.type}
        />
        <InputMoney
          name="amount"
          type="number"
          placeholder="Amount"
          register={register}
          errors={errors.amount}
          isExpense={transactionType === "Expense"}
        />
        <div className="flex items-center justify-end gap-3 pt-1">
          <ButtonSecondary type="button" textButton="Cancel" />
          <ButtonPrimary
            type="submit"
            textButton={isSubmitting ? "Saving…" : isEdit ? "Save" : "Add"}
            disabled={isSubmitting}
            loading={isSubmitting}
          />
        </div>
      </form>
    </Modal>
  );
};

export default ModalAddTrans;
