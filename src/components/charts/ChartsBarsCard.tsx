import { BarChart } from "@mui/x-charts";
import { useCompactMoneyFormatter } from "@/hooks/useMoney";
import type { IBarChartItem } from "./Charts.types";

interface IChartsBarsCardProps {
  data: IBarChartItem[];
  title: string;
  valueFormatter?: (value: number) => string;
}

const ChartsBarsCard = ({ data, title, valueFormatter }: IChartsBarsCardProps) => {
  const compactMoney = useCompactMoneyFormatter();
  const axisFormatter =
    valueFormatter ?? ((value: number) => compactMoney.format(value));
  const values = data.map((item) => item.value);
  const maxValue = values.length > 0 ? Math.max(...values) : 0;

  return (
    <div className="card mx-auto w-full max-w-[560px] p-4 font-sans md:p-6">
      <div className="flex items-center justify-between gap-2 pb-3">
        <h3 className="text-base font-semibold text-ink md:text-lg">{title}</h3>
      </div>
      {data.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted">
          No data for the selected filters.
        </p>
      ) : (
        <BarChart
          height={230}
          grid={{ vertical: false, horizontal: true }}
          hideLegend
          xAxis={[
            {
              scaleType: "band",
              data: data.map((item) => item.label),
              disableTicks: true,
              colorMap: {
                type: "ordinal",
                values: data.map((item) => item.label),
                colors: data.map((item) => item.color ?? "#00B894"),
              },
            },
          ]}
          series={[{ data: values }]}
          yAxis={[
            {
              min: 0,
              max: Math.max(maxValue * 1.3, 1),
              width: 56,
              tickNumber: 8,
              tickLabelInterval: (_value, index) => index % 2 === 0,
              disableTicks: true,
              disableLine: true,
              valueFormatter: axisFormatter,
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
        />
      )}
    </div>
  );
};

export default ChartsBarsCard;
