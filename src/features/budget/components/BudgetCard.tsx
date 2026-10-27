import ProgressLine from "@/components/ui/progressLine/ProgressLine";
import { BudgetContext } from "@/context/BudgetContext/useBudgetContext";
import { useMoneyFormatter } from "@/hooks/useMoney";
import dayjs from "dayjs";
import { useContext } from "react";
import type { IBudgetCard } from "../Budget.type";

const BudgetCard = ({ title, type }: IBudgetCard) => {
  const moneyFormatter = useMoneyFormatter();
  const { totalBudgetAmountMonth, totalBudgetAmountLastMonth, month } =
    useContext(BudgetContext);

  const totalBudget = totalBudgetAmountMonth.totalBudget;
  const totalSpent = totalBudgetAmountMonth.totalSpent;
  const remaining = totalBudget - totalSpent;
  const percent = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;
  const lastMonthSpent = totalBudgetAmountLastMonth.totalSpent;
  const comparedLastMonth =
    lastMonthSpent > 0
      ? Math.round((totalSpent / lastMonthSpent) * 100 - 100)
      : 0;

  const value =
    type === "budget"
      ? moneyFormatter.format(totalBudget)
      : type === "spent"
        ? moneyFormatter.format(totalSpent)
        : moneyFormatter.format(remaining);

  return (
    <div className="flex h-full w-full flex-col gap-2 rounded-2xl bg-white p-4 shadow-card md:p-5">
      <p className="text-xs font-medium text-muted">{title}</p>
      <p
        className={`text-2xl font-semibold tracking-tight tabular-nums md:text-[28px] ${
          type === "remaining" && remaining < 0 ? "text-[#b91c1c]" : "text-ink"
        }`}
      >
        {value}
      </p>
      <div className="mt-auto">
        {type === "budget" ? (
          <p className="text-xs text-[#047857]">
            For {dayjs(`${month}-01`).format("MMMM YYYY")}
          </p>
        ) : type === "spent" ? (
          <p
            className={`text-xs ${
              lastMonthSpent === 0
                ? "text-muted"
                : comparedLastMonth > 0
                  ? "text-[#b91c1c]"
                  : "text-[#047857]"
            }`}
          >
            {lastMonthSpent === 0
              ? "No spending last month"
              : comparedLastMonth === 0
                ? "Same as last month"
                : `${Math.abs(comparedLastMonth)}% ${
                    comparedLastMonth < 0 ? "less" : "more"
                  } than last month`}
          </p>
        ) : (
          <div className="grid gap-1.5">
            <ProgressLine parsent={percent} />
            {remaining < 0 ? (
              <p className="text-xs text-[#b91c1c]">
                Over budget by {moneyFormatter.format(Math.abs(remaining))}
              </p>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
};

export default BudgetCard;
