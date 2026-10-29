import { useContext } from "react";
import type { IButtonPrimaryActionsProps } from "./Buttons.type";
import plus from "@/assets/icon_plus.svg";
import { ModalContext } from "@/context/ModalContext/useModalContext";

const ButtonPrimaryActions = ({
  textButton,
  type = "button",
  entity,
}: IButtonPrimaryActionsProps) => {
  const { openAddModal } = useContext(ModalContext);

  return (
    <button
      type={type}
      onClick={() => openAddModal(entity)}
      className="flex min-h-11 min-w-30 items-center justify-center gap-2 rounded-lg bg-brand-strong px-5 text-sm font-medium tracking-[0.02em] text-white transition duration-150 hover:bg-[#065f46] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-strong focus-visible:ring-offset-2 active:scale-[0.98]"
    >
      <img src={plus} alt="" aria-hidden="true" />
      {textButton}
    </button>
  );
};

export default ButtonPrimaryActions;
