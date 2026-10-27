import type { IButtonProps } from "./Buttons.type";

const Spinner = () => (
  <span
    aria-hidden="true"
    className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
  />
);

const ButtonPrimary = ({
  textButton,
  type,
  disabled,
  loading = false,
  onClick,
}: IButtonProps) => (
  <button
    type={type}
    disabled={disabled || loading}
    onClick={onClick}
    aria-busy={loading || undefined}
    className="box-border flex min-h-11 min-w-[120px] items-center justify-center gap-2 rounded-lg bg-brand-strong px-5 text-sm font-medium tracking-[0.02em] text-white transition duration-150 hover:bg-[#065f46] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-strong focus-visible:ring-offset-2 active:scale-[0.98] active:bg-[#064e3b] disabled:cursor-not-allowed disabled:opacity-60"
  >
    {loading ? <Spinner /> : null}
    {textButton}
  </button>
);

export default ButtonPrimary;
