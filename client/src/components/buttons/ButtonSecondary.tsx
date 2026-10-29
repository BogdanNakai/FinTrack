import { useContext } from "react";
import { ModalContext } from "@/context/ModalContext/useModalContext";
import type { IButtonProps } from "./Buttons.type";

const ButtonSecondary = ({
  textButton,
  type = "button",
  onClick,
}: IButtonProps) => {
  const { closeModal } = useContext(ModalContext);

  return (
    <button
      type={type}
      onClick={onClick ?? closeModal}
      className="box-border flex min-h-11 min-w-30 items-center justify-center rounded-lg border border-brand-strong px-5 text-sm font-medium tracking-[0.02em] text-brand-strong transition duration-150 hover:bg-brand-strong hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-strong focus-visible:ring-offset-2 active:scale-[0.98]"
    >
      {textButton}
    </button>
  );
};

export default ButtonSecondary;
