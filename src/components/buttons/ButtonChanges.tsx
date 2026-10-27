import type { IButtonProps } from "./Buttons.type";

const ButtonChanges = ({ textButton, onClick }: IButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="block min-h-11 min-w-30 rounded-lg border border-line bg-[#e2e8f0] px-5 text-sm font-medium tracking-[0.02em] text-ink transition duration-150 hover:bg-[#f1f5f9] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-strong focus-visible:ring-offset-2 active:scale-[0.98]"
    >
      {textButton}
    </button>
  );
};

export default ButtonChanges;
