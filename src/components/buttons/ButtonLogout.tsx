import type { IButtonProps } from "./Buttons.type";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "@/services/auth";

const ButtonLogout = ({ textButton }: IButtonProps) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate("/login", { replace: true });
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="box-border block min-h-11 min-w-30 rounded-lg border border-line bg-[#e2e8f0] px-5 text-sm font-medium tracking-[0.02em] text-ink transition duration-150 hover:bg-[#cbd5e1] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-strong focus-visible:ring-offset-2 active:scale-[0.98]"
    >
      {textButton}
    </button>
  );
};

export default ButtonLogout;
