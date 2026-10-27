import trendUpp from "@/assets/icon_trendUpp.svg";
import trendDown from "@/assets/icon_trendDown.svg";
import { useMoneyFormatter } from "@/hooks/useMoney";
import type { IDashboardCard } from "./DashboardCard.type";

const DashboardCard = ({
  title,
  balanse,
  growth,
  positiveIsGood = true,
  hint,
}: IDashboardCard) => {
  const moneyFormatter = useMoneyFormatter();
  const isNeutral = growth === 0;
  const isPositive = growth > 0;
  const isGood = positiveIsGood ? isPositive : !isPositive;

  return (
    <div className="flex h-full w-full flex-col gap-2 rounded-2xl bg-white p-4 shadow-card md:p-5">
      <p className="text-xs font-medium text-muted">{title}</p>
      <p className="text-2xl font-semibold tracking-tight text-ink tabular-nums md:text-[28px]">
        {moneyFormatter.format(balanse)}
      </p>
      <div className="mt-auto flex items-center gap-2">
        <p
          className={`text-xs ${
            isNeutral
              ? "text-muted"
              : isGood
                ? "text-[#047857]"
                : "text-[#b91c1c]"
          }`}
        >
          {isNeutral ? "No change" : `${Math.abs(growth)}%`} vs last month
        </p>
        {isNeutral ? null : (
          <img
            src={isPositive ? trendUpp : trendDown}
            alt=""
            aria-hidden="true"
            className="h-3 w-3"
          />
        )}
      </div>
      {hint ? <p className="text-[11px] text-muted">{hint}</p> : null}
    </div>
  );
};

export default DashboardCard;
