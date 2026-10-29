import { BarChart } from "@mui/x-charts";
import useMediaQuery from "@mui/material/useMediaQuery";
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
  const axisMax = Math.max(maxValue * 1.3, 1);
  const isCompact = useMediaQuery("(max-width: 639px)");
  const labels = data.map((item) => item.label);
  const colors = data.map((item) => item.color ?? "#00A383");

  return (
    <div className="card w-full p-4 font-sans md:p-6">
      <div className="flex items-center justify-between gap-2 pb-3">
        <h3 className="text-base font-semibold text-ink md:text-lg">{title}</h3>
      </div>
      {data.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted">
          No data for the selected filters.
        </p>
      ) : (
        <>
          <ul className="sr-only">
            {data.map((item) => (
              <li key={item.label}>
                {item.label}: {axisFormatter(item.value)}
              </li>
            ))}
          </ul>
          {isCompact ? (
            <BarChart
              height={Math.max(240, data.length * 44)}
              layout="horizontal"
              grid={{ vertical: true, horizontal: false }}
              hideLegend
              yAxis={[
                {
                  scaleType: "band",
                  data: labels,
                  width: 108,
                  disableTicks: true,
                  disableLine: true,
                  tickLabelStyle: { fontSize: 11 },
                  colorMap: {
                    type: "ordinal",
                    values: labels,
                    colors,
                  },
                },
              ]}
              xAxis={[
                {
                  min: 0,
                  max: axisMax,
                  tickNumber: 4,
                  disableTicks: true,
                  disableLine: true,
                  valueFormatter: axisFormatter,
                },
              ]}
              series={[{ data: values }]}
              margin={{ left: 0, right: 12, top: 4, bottom: 0 }}
              sx={{
                width: "100%",
                "& .MuiChartsGrid-line": {
                  stroke: "#e2e8f0",
                  strokeWidth: 1,
                },
              }}
            />
          ) : (
            <BarChart
              height={230}
              grid={{ vertical: false, horizontal: true }}
              hideLegend
              xAxis={[
                {
                  scaleType: "band",
                  data: labels,
                  disableTicks: true,
                  colorMap: {
                    type: "ordinal",
                    values: labels,
                    colors,
                  },
                },
              ]}
              series={[{ data: values }]}
              yAxis={[
                {
                  min: 0,
                  max: axisMax,
                  width: 56,
                  tickNumber: 8,
                  tickLabelInterval: (_value, index) => index % 2 === 0,
                  disableTicks: true,
                  disableLine: true,
                  valueFormatter: axisFormatter,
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
            />
          )}
        </>
      )}
    </div>
  );
};

export default ChartsBarsCard;
