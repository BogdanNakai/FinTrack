import { categoryOptions } from "@/constants/app";
import ButtonPrimary from "../buttons/ButtonPrimary";
import ButtonSecondary from "../buttons/ButtonSecondary";
import InputMoney from "../form/InputMoney";
import InputPopap from "../form/InputPopap";
import SelectForm from "../form/SelectForm";
import { useForm } from "react-hook-form";
import type { IBudgetForm, TOnSubmitFormBudget } from "@/types/budget.type";
import { getStorage } from "@/services/localStorage";
import { STORAGE_KEYS } from "@/services/storageKeys";
import { useActions } from "@/hooks/useActions";
import { useContext, useEffect } from "react";
import { ModalContext } from "@/context/ModalContext/useModalContext";
import FormInputMonth from "../form/FormInputMonth";
import { BudgetContext } from "@/context/BudgetContext/useBudgetContext";
import { createId } from "@/utils/id";
import Modal from "./Modal";

const ModalAddBudget = () => {
  const { addBudget, editBudget } = useActions();
  const { mode, editId, closeModal, showNotification } =
    useContext(ModalContext);
  const { allBudgets, month } = useContext(BudgetContext);
  const isEdit = mode === "edit";
  const existingBudget = allBudgets.find((item) => item.idRecord === editId);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setError,
  } = useForm<IBudgetForm>({
    mode: "onSubmit",
    defaultValues: {
      month,
      budgetSpent: 0,
    },
  });

  const onSubmit: TOnSubmitFormBudget = (data) => {
    const idUser = getStorage(STORAGE_KEYS.ACTIVE_USER_ID, "");

    if (!idUser) {
      showNotification("failed", "Please sign in again.");
      return;
    }

    if (isEdit && !existingBudget) {
      showNotification("failed", "Budget was not found.");
      closeModal();
      return;
    }

    const duplicate = allBudgets.find(
      (budget) =>
        budget.month === data.month &&
        budget.category === data.category &&
        budget.idRecord !== editId,
    );

    if (duplicate) {
      setError("category", {
        type: "validate",
        message: "A budget for this category and month already exists",
      });
      return;
    }

    const payload: IBudgetForm = {
      ...data,
      idUser,
      idRecord: existingBudget?.idRecord ?? createId("budget"),
      budgetSpent: existingBudget?.budgetSpent ?? 0,
    };

    try {
      if (isEdit) {
        editBudget(payload);
      } else {
        addBudget(payload);
      }

      reset();
      closeModal();
      showNotification(
        "success",
        isEdit ? "Budget updated successfully!" : "Budget added successfully!",
      );
    } catch {
      showNotification("failed", "Failed to save budget. Please try again.");
    }
  };

  useEffect(() => {
    if (!isEdit || !existingBudget) return;

    reset({
      category: existingBudget.category,
      month: existingBudget.month,
      budgetLimit: existingBudget.budgetLimit,
      budgetName: existingBudget.budgetName,
      budgetSpent: existingBudget.budgetSpent ?? 0,
    });
  }, [existingBudget, isEdit, reset]);

  return (
    <Modal
      title={isEdit ? "Edit Budget" : "Add New Budget"}
      onClose={closeModal}
      widthClass="max-w-[640px]"
    >
      <form className="grid grid-cols-1 gap-3.5" onSubmit={handleSubmit(onSubmit)}>
        <SelectForm
          options={categoryOptions}
          name="category"
          label="Category"
          control={control}
          errors={errors.category}
        />
        <InputMoney
          name="budgetLimit"
          register={register}
          type="number"
          placeholder="Budget Limit"
          errors={errors.budgetLimit}
        />
        <FormInputMonth control={control} name="month" errors={errors.month} />
        <InputPopap
          name="budgetName"
          register={register}
          placeholder="Notes"
          type="text"
          errors={errors.budgetName}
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

export default ModalAddBudget;
