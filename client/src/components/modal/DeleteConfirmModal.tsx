import { useContext } from "react";
import { ModalContext } from "@/context/ModalContext/useModalContext";
import { useActions } from "@/hooks/useActions";
import Modal from "./Modal";
import ButtonCancel from "../buttons/ButtonCancel";
import ButtonRemove from "../buttons/ButtonRemove";

const entityLabels = {
  transaction: { title: "Transaction", text: "transaction" },
  budget: { title: "Budget", text: "budget" },
  goal: { title: "Goal", text: "goal" },
  goalFunds: { title: "Goal", text: "goal" },
} as const;

const DeleteConfirmModal = () => {
  const {
    deleteEntity,
    deleteId,
    closeDeleteModal,
    showNotification,
  } = useContext(ModalContext);
  const { deleteTransaction, deleteBudget, deleteGoal } = useActions();

  if (!deleteEntity) return null;

  const label = entityLabels[deleteEntity];

  const handleDelete = () => {
    if (deleteEntity === "transaction") deleteTransaction(deleteId);
    if (deleteEntity === "budget") deleteBudget(deleteId);
    if (deleteEntity === "goal") deleteGoal(deleteId);

    closeDeleteModal();
    showNotification("success", `${label.title} deleted successfully.`);
  };

  return (
    <Modal
      title={`Delete ${label.title}?`}
      onClose={closeDeleteModal}
      widthClass="max-w-[480px]"
    >
      <p className="pb-5 text-center text-[14px] tracking-[0.02em] text-[#64748B]">
        Are you sure you want to delete this {label.text}? This action cannot be
        undone.
      </p>
      <div className="flex items-center justify-center gap-[10px]">
        <ButtonCancel textButton="Cancel" onClick={closeDeleteModal} />
        <ButtonRemove textButton="Delete" onClick={handleDelete} />
      </div>
    </Modal>
  );
};

export default DeleteConfirmModal;
