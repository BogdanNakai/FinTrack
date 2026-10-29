import { useContext } from "react";
import { ModalContext } from "@/context/ModalContext/useModalContext";
import type { IButtonProps } from "./Buttons.type";

const ButtonCancel = ({ textButton, onClick }: IButtonProps) => {
  const { closeDeleteModal } = useContext(ModalContext);

  return (
    <button
      type="button"
      onClick={onClick ?? closeDeleteModal}
      className="box-border block min-h-11 min-w-30 rounded-lg border border-line bg-white px-5 text-sm font-medium tracking-[0.02em] text-ink transition duration-150 hover:bg-[#f8fafc] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-strong focus-visible:ring-offset-2 active:scale-[0.98]"
    >
      {textButton}
    </button>
  );
};

export default ButtonCancel;
