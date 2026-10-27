import { categoryOptions, goalStatusOptions } from "@/constants/app";
import ButtonPrimary from "../buttons/ButtonPrimary";
import ButtonSecondary from "../buttons/ButtonSecondary";
import InputData from "../form/InputData";
import InputMoney from "../form/InputMoney";
import InputPopap from "../form/InputPopap";
import SelectForm from "../form/SelectForm";
import { useForm } from "react-hook-form";
import type { IGoalForm, TOnSubmitFormGoal } from "@/types/goals.types";
import { useActions } from "@/hooks/useActions";
import { getStorage } from "@/services/localStorage";
import { STORAGE_KEYS } from "@/services/storageKeys";
import { useContext, useEffect } from "react";
import { ModalContext } from "@/context/ModalContext/useModalContext";
import { useAppSelector } from "@/app/hooks";
import { usePreferredCurrency } from "@/hooks/useMoney";
import { createId } from "@/utils/id";
import { DATE_FORMAT } from "@/utils/date";
import dayjs from "dayjs";
import Modal from "./Modal";

const ModalAddGoal = () => {
  const { mode, editId, closeModal, showNotification } =
    useContext(ModalContext);
  const { addGoal, editGoal } = useActions();
  const preferredCurrency = usePreferredCurrency();
  const idUser = getStorage(STORAGE_KEYS.ACTIVE_USER_ID, "");
  const allGoals = useAppSelector((state) => state.goals.goals).filter(
    (goal) => goal.idUser === idUser,
  );
  const isEdit = mode === "edit";
  const existingGoal = allGoals.find((goal) => goal.idRecord === editId);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
    reset,
  } = useForm<IGoalForm>({
    mode: "onSubmit",
    defaultValues: {
      status: "Ongoing",
      currency: preferredCurrency,
      savedAmount: 0,
      startDate: dayjs().format(DATE_FORMAT),
    },
  });

  const onSubmit: TOnSubmitFormGoal = (data) => {
    if (!idUser) {
      showNotification("failed", "Please sign in again.");
      return;
    }

    if (isEdit && !existingGoal) {
      showNotification("failed", "Goal was not found.");
      closeModal();
      return;
    }

    const duplicate = allGoals.find(
      (goal) =>
        goal.goalName.trim().toLowerCase() ===
          data.goalName.trim().toLowerCase() &&
        goal.idRecord !== editId,
    );

    if (duplicate) {
      setError("goalName", {
        type: "validate",
        message: "A goal with this name already exists",
      });
      return;
    }

    const payload: IGoalForm = {
      ...data,
      idUser,
      idRecord: existingGoal?.idRecord ?? createId("goal"),
      savedAmount: existingGoal?.savedAmount ?? 0,
      currency: existingGoal?.currency ?? preferredCurrency,
    };

    try {
      if (isEdit) {
        editGoal(payload);
      } else {
        addGoal(payload);
      }

      closeModal();
      showNotification(
        "success",
        isEdit ? "Goal updated successfully!" : "Goal added successfully!",
      );
    } catch {
      showNotification("failed", "Failed to save goal. Please try again.");
    }
  };

  useEffect(() => {
    if (!isEdit || !existingGoal) return;

    reset({
      goalName: existingGoal.goalName,
      targetAmount: existingGoal.targetAmount,
      startDate: existingGoal.startDate,
      endDate: existingGoal.endDate,
      category: existingGoal.category,
      status: existingGoal.status,
    });
  }, [existingGoal, isEdit, reset]);

  return (
    <Modal
      title={isEdit ? "Edit Goal" : "Add New Goal"}
      onClose={closeModal}
      widthClass="max-w-[640px]"
    >
      <form className="grid grid-cols-1 gap-3.5" onSubmit={handleSubmit(onSubmit)}>
        <InputPopap
          name="goalName"
          register={register}
          placeholder="Goal Name"
          type="text"
          errors={errors.goalName}
        />
        <InputMoney
          name="targetAmount"
          register={register}
          type="number"
          placeholder="Target Amount"
          errors={errors.targetAmount}
        />
        <InputData
          name="startDate"
          control={control}
          placeholder="Start Date"
        />
        <InputData
          name="endDate"
          control={control}
          placeholder="End Date"
          validate={(value, formValues) =>
            dayjs(value).isBefore(dayjs(formValues.startDate), "day")
              ? "End date must be the same as or later than the start date"
              : true
          }
        />
        <SelectForm
          options={categoryOptions}
          name="category"
          label="Category"
          control={control}
          errors={errors.category}
        />
        <SelectForm
          options={goalStatusOptions}
          name="status"
          label="Status"
          control={control}
          errors={errors.status}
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

export default ModalAddGoal;
