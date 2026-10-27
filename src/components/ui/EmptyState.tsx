import type { ReactNode } from "react";
import ButtonPrimary from "@/components/buttons/ButtonPrimary";

interface IEmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
}

const DefaultIcon = () => (
  <svg
    width="44"
    height="44"
    viewBox="0 0 48 48"
    fill="none"
    aria-hidden="true"
  >
    <rect
      x="7"
      y="12"
      width="34"
      height="26"
      rx="5"
      stroke="#94A3B8"
      strokeWidth="2"
    />
    <path d="M7 20h34" stroke="#94A3B8" strokeWidth="2" />
    <path
      d="M17 28h9"
      stroke="#CBD5E1"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="35.5" cy="17" r="2" fill="#CBD5E1" />
  </svg>
);

const EmptyState = ({
  title,
  description,
  icon,
  actionLabel,
  onAction,
}: IEmptyStateProps) => (
  <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-[#cbd5e1] bg-white px-6 py-12 text-center">
    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f1f5f9]">
      {icon ?? <DefaultIcon />}
    </div>
    <p className="text-base font-semibold text-ink">{title}</p>
    {description ? (
      <p className="max-w-[440px] text-sm leading-relaxed text-muted">
        {description}
      </p>
    ) : null}
    {actionLabel && onAction ? (
      <div className="pt-2">
        <ButtonPrimary type="button" textButton={actionLabel} onClick={onAction} />
      </div>
    ) : null}
  </div>
);

export default EmptyState;
