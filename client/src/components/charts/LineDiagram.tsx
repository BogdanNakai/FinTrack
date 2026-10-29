import { LineChart } from "@mui/x-charts";
import { useCompactMoneyFormatter } from "@/hooks/useMoney";
import type { ILineDiagram } from "./Charts.types";

const LineDiagram: React.FC<ILineDiagram> = ({
  labels,
  seriesData,
  title,
  subtitle = "Monthly trend",
}) => {
  const compactMoney = useCompactMoneyFormatter();
  const values = seriesData.flatMap((series) =>
    series.data.filter((value): value is number => value !== null),
  );
  const maxNumber = values.length > 0 ? Math.max(...values) : 0;
  const summary = labels
    .map(
      (label, index) =>
        `${label}: ${seriesData
          .map((series) => {
            const value = series.data[index];
            return `${series.label} ${compactMoney.format(value ?? 0)}`;
          })
          .join(", ")}`,
    )
    .join("; ");

  return (
    <div className="card w-full p-4 font-sans md:p-6">
      <div className="flex items-start justify-between gap-2 pb-3">
        <h3 className="text-base font-semibold text-ink md:text-lg">{title}</h3>
        <p className="pt-0.5 text-xs text-muted">{subtitle}</p>
      </div>
      <p className="sr-only">
        {title}. {summary}
      </p>
      <div className="h-52 md:h-64">
        <LineChart
          grid={{ vertical: false, horizontal: true }}
          series={seriesData}
          xAxis={[
            {
              scaleType: "point",
              data: labels,
              height: 28,
              disableTicks: true,
            },
          ]}
          yAxis={[
            {
              min: 0,
              max: Math.max(maxNumber * 1.2, 1),
              width: 56,
              tickNumber: 8,
              tickLabelInterval: (_value, index) => index % 2 === 0,
              disableTicks: true,
              disableLine: true,
              valueFormatter: (value: number) => compactMoney.format(value),
            },
          ]}
          margin={{ left: 0, right: 24, top: 0, bottom: 0 }}
          sx={{
            width: "100%",
            "& .MuiChartsGrid-line": {
              stroke: "#e2e8f0",
              strokeWidth: 1,
            },
          }}
          slotProps={{
            legend: {
              position: { vertical: "bottom", horizontal: "center" },
            },
          }}
        />
      </div>
    </div>
  );
};

export default LineDiagram;
