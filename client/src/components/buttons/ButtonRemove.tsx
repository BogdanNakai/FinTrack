import type { IButtonProps } from "./Buttons.type";

interface IButtonRemoveProps extends IButtonProps {
  onClick?: () => void;
}

const ButtonRemove = ({ textButton, onClick }: IButtonRemoveProps) => (
  <button
    type="button"
    onClick={onClick}
    className="box-border block min-h-11 min-w-30 rounded-lg bg-[#DC2626] px-5 text-sm font-medium tracking-[0.02em] text-white transition duration-150 hover:bg-[#b91c1c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] focus-visible:ring-offset-2 active:scale-[0.98]"
  >
    {textButton}
  </button>
);

export default ButtonRemove;
