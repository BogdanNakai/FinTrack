import React from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  type ChartOptions,
  type Plugin,
} from "chart.js";
import { Pie } from "react-chartjs-2";
import type { MyComponentProps } from "./Charts.types";

ChartJS.register(ArcElement, Tooltip);
ChartJS.defaults.font.family = '"Inter", sans-serif';

const options: ChartOptions<"pie"> = {
  responsive: true,
  maintainAspectRatio: false,
  layout: {
    padding: {
      top: 10,
      right: 10,
      bottom: 30,
      left: 10,
    },
  },
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      enabled: true,
      callbacks: {
        label: (context) => `${context.label}: ${context.parsed}%`,
      },
    },
  },
};

const isLightColor = (hex: string) => {
  const normalized = hex.replace("#", "");
  const full =
    normalized.length === 3
      ? normalized
          .split("")
          .map((char) => char + char)
          .join("")
      : normalized;
  const red = parseInt(full.slice(0, 2), 16);
  const green = parseInt(full.slice(2, 4), 16);
  const blue = parseInt(full.slice(4, 6), 16);
  const luminance = (0.299 * red + 0.587 * green + 0.114 * blue) / 255;

  return luminance > 0.65;
};

const ExpenseBreakdownCard: React.FC<MyComponentProps> = ({
  categoriesData,
  title,
  text,
}) => {
  const bottomDepthPlugin: Plugin<"pie"> = {
    id: "bottomDepthPlugin",
    beforeDatasetDraw(chart) {
      const { ctx } = chart;
      const meta = chart.getDatasetMeta(0);
      const depth = 26;

      ctx.save();

      for (let i = depth; i > 0; i--) {
        meta.data.forEach((element, index) => {
          const arc = element as ArcElement;

          const { startAngle, endAngle, outerRadius, innerRadius, x, y } = arc;
          const category = categoriesData[index];

          if (!category) return;

          const midAngle = startAngle + (endAngle - startAngle) / 2;
          const isBottomSector = Math.sin(midAngle) > -0.2;

          if (isBottomSector) {
            ctx.beginPath();
            ctx.arc(x, y + i, outerRadius, startAngle, endAngle);
            if (innerRadius > 0) {
              ctx.arc(x, y + i, innerRadius, endAngle, startAngle, true);
            }
            ctx.closePath();

            ctx.fillStyle = category.darkColor;
            ctx.fill();
          }
        });
      }

      ctx.restore();
    },
    afterDatasetDraw(chart) {
      const { ctx } = chart;
      const meta = chart.getDatasetMeta(0);

      meta.data.forEach((element, index) => {
        const arc = element as ArcElement;
        const { startAngle, endAngle, outerRadius, x, y } = arc;
        const category = categoriesData[index];

        if (!category || category.value < 4) return;

        const midAngle = startAngle + (endAngle - startAngle) / 2;
        const textRadius = outerRadius * 0.65;
        const textX = x + Math.cos(midAngle) * textRadius;
        const textY = y + Math.sin(midAngle) * textRadius;

        ctx.save();
        ctx.fillStyle = isLightColor(category.color) ? "#1E293B" : "#ffffff";
        ctx.font = '600 13px "Inter", sans-serif';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.translate(textX, textY);
        ctx.scale(1, 1.4);
        ctx.fillText(`${category.value}%`, 0, 0);
        ctx.restore();
      });
    },
  };

  const data = {
    labels: categoriesData.map((item) => item.label),
    datasets: [
      {
        data: categoriesData.map((item) => item.value),
        backgroundColor: categoriesData.map((item) => item.color),
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="card mx-auto w-full max-w-[560px] p-4 md:p-6">
      <div className="pb-3">
        <h3 className="text-base font-semibold text-ink md:text-lg">{title}</h3>
        <p className="mt-1 text-xs text-muted md:text-sm">{text}</p>
      </div>
      {categoriesData.length === 0 ? (
        <p className="py-16 text-center text-sm text-muted">
          No data for the selected filters.
        </p>
      ) : (
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:justify-between lg:flex-nowrap">
          <div
            className="h-[210px] w-full max-w-[250px] origin-left"
            style={{ transform: "scaleY(0.75)" }}
          >
            <Pie data={data} options={options} plugins={[bottomDepthPlugin]} />
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:min-w-[140px]">
            {categoriesData.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-3"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span
                    className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="truncate text-xs font-medium text-ink">
                    {item.label}
                  </span>
                </span>
                <span className="text-xs tabular-nums text-muted">
                  {item.value}%
                </span>
              </div>
            ))}
          </div>
          <ul className="sr-only">
            {categoriesData.map((item) => (
              <li key={`summary-${item.label}`}>
                {item.label}: {item.value} percent
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ExpenseBreakdownCard;
