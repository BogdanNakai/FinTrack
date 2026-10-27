interface IProgressLineProps {
  parsent: number;
}

const ProgressLine = ({ parsent }: IProgressLineProps) => {
  const clamped = Math.max(0, Math.min(parsent, 100));
  const isOverBudget = parsent > 100;

  return (
    <div className="flex items-center gap-2">
      <div
        className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-[#e5e7eb]"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(clamped)}
        aria-label={`Progress ${Math.floor(parsent)}%`}
      >
        <div
          className={`h-full rounded-full transition-[width] duration-300 ${
            isOverBudget ? "bg-[#ef4444]" : "bg-[#00b894]"
          }`}
          style={{ width: `${clamped}%` }}
        />
      </div>
      <span className="w-9 shrink-0 text-right text-[11px] font-medium tabular-nums text-muted">
        {Math.floor(parsent)}%
      </span>
    </div>
  );
};

export default ProgressLine;
