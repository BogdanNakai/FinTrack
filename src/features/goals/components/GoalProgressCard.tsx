import { BarChart } from "@mui/x-charts";
import { GoalContext } from "@/context/GoalContext/useGoalsContext";
import { useCompactMoneyFormatter } from "@/hooks/useMoney";
import { useContext } from "react";

const GoalProgressCard = () => {
  const { goalsResult } = useContext(GoalContext);
  const compactMoney = useCompactMoneyFormatter();
  const goalProgressData = goalsResult.map((goal) => ({
    label: goal.goalName,
    saved: goal.savedAmount,
    remaining: Math.max(goal.targetAmount - goal.savedAmount, 0),
  }));

  return (
    <div className="card mx-auto w-full max-w-[560px] p-4 font-sans md:p-6">
      <div className="flex items-center justify-between gap-2 pb-3">
        <h3 className="text-base font-semibold text-ink md:text-lg">
          Goal Progress
        </h3>
      </div>
      {goalProgressData.length === 0 ? (
        <p className="py-16 text-center text-sm text-muted">
          No goals match the selected filters.
        </p>
      ) : (
        <BarChart
          height={230}
          grid={{ vertical: false, horizontal: true }}
          dataset={goalProgressData}
          xAxis={[
            {
              dataKey: "label",
              categoryGapRatio: 0.6,
              barGapRatio: 0.4,
            },
          ]}
          series={[
            { dataKey: "saved", label: "Saved", color: "#00B894" },
            {
              dataKey: "remaining",
              label: "Remaining",
              color: "#CBD5E1",
            },
          ]}
          margin={{ left: 0, right: 10, top: 0, bottom: 0 }}
          sx={{
            width: "100%",
            "& .MuiChartsGrid-line": {
              stroke: "#e2e8f0",
              strokeWidth: 1,
            },
          }}
          slotProps={{
            legend: {
              position: { vertical: "top", horizontal: "end" },
            },
          }}
          yAxis={[
            {
              width: 56,
              tickNumber: 8,
              tickLabelInterval: (_value, index) => index % 2 === 0,
              disableTicks: true,
              disableLine: true,
              valueFormatter: (value: number) => compactMoney.format(value),
            },
          ]}
        />
      )}
    </div>
  );
};

export default GoalProgressCard;
