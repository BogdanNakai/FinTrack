import deleteIcon from "@/assets/icon_remove.svg";
import editIcon from "@/assets/icon_change.svg";
import { useContext } from "react";
import { ModalContext } from "@/context/ModalContext/useModalContext";
import type { IButtonActionsProps } from "./Buttons.type";

const ButtonActions = ({ idRecord, entity }: IButtonActionsProps) => {
  const { openEditModal, openDeleteModal } = useContext(ModalContext);

  return (
    <span className="flex justify-start gap-2">
      <button
        type="button"
        aria-label={`Edit ${entity}`}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5C644] transition hover:brightness-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-strong focus-visible:ring-offset-1"
        onClick={() => openEditModal(entity, idRecord)}
      >
        <img src={editIcon} alt="" aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label={`Delete ${entity}`}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#DC2626] transition hover:brightness-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-strong focus-visible:ring-offset-1"
        onClick={() => openDeleteModal(entity, idRecord)}
      >
        <img src={deleteIcon} alt="" aria-hidden="true" />
      </button>
    </span>
  );
};

export default ButtonActions;
