import { Link } from "react-router-dom";
import type { IButtonProps } from "./Buttons.type";

const ButtonLinkPrimary = ({ type, textButton, link }: IButtonProps) => {
  return (
    <Link
      to={`${link}`}
      type={type}
      className="box-border flex min-h-11 min-w-30 items-center justify-center rounded-lg border border-line bg-brand-strong px-5 text-sm font-medium tracking-[0.02em] text-white transition duration-150 hover:bg-[#065f46] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-strong focus-visible:ring-offset-2 active:scale-[0.98]"
    >
      {textButton}
    </Link>
  );
};

export default ButtonLinkPrimary;
