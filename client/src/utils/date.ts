import dayjs, { type Dayjs } from "dayjs";
import isBetween from "dayjs/plugin/isBetween";
import isoWeek from "dayjs/plugin/isoWeek";
import type { TDateRange, TTimePeriod } from "@/types/category.type";

dayjs.extend(isoWeek);
dayjs.extend(isBetween);

export const DATE_FORMAT = "YYYY-MM-DD";
export const MONTH_FORMAT = "YYYY-MM";

export const getMonthKey = (date: string) => dayjs(date).format(MONTH_FORMAT);

export const getMonthLabel = (month: string) => dayjs(month).format("MMM YYYY");

export const isValidDate = (date: string) => dayjs(date, DATE_FORMAT, true).isValid();

export const getLastSixMonthLabels = (endMonth: string = dayjs().format(MONTH_FORMAT)) => {
  const end = dayjs(`${endMonth}-01`);

  return Array.from({ length: 6 }, (_, index) =>
    end.subtract(5 - index, "month").format("MMM"),
  );
};

export const getLastSixMonths = (
  endMonth: string = dayjs().format(MONTH_FORMAT),
): string[] => {
  const end = dayjs(`${endMonth}-01`);

  return Array.from({ length: 6 }, (_, index) =>
    end.subtract(5 - index, "month").format(MONTH_FORMAT),
  );
};

export const isDateInRange = (
  date: string,
  range: TDateRange,
  now: Dayjs = dayjs(),
): boolean => {
  const target = dayjs(date);

  if (!target.isValid()) return false;

  switch (range) {
    case "Today":
      return target.isSame(now, "day");
    case "This Week":
      return target.isBetween(
        now.startOf("isoWeek"),
        now.endOf("isoWeek"),
        "day",
        "[]",
      );
    case "This Month":
      return target.isSame(now, "month");
    case "Last Month":
      return target.isSame(now.subtract(1, "month"), "month");
    case "Last 3 Months":
      return target.isBetween(
        now.subtract(2, "month").startOf("month"),
        now.endOf("month"),
        "day",
        "[]",
      );
    case "All Time":
    default:
      return true;
  }
};

export const isDateInPeriod = (
  date: string,
  period: TTimePeriod,
  now: Dayjs = dayjs(),
): boolean => {
  const target = dayjs(date);

  if (!target.isValid()) return false;

  switch (period) {
    case "Weekly":
      return target.isBetween(
        now.startOf("isoWeek"),
        now.endOf("isoWeek"),
        "day",
        "[]",
      );
    case "Monthly":
      return target.isSame(now, "month");
    case "Quarterly":
      return target.isBetween(
        now.subtract(2, "month").startOf("month"),
        now.endOf("month"),
        "day",
        "[]",
      );
    case "Yearly":
      return target.isSame(now, "year");
    case "All Time":
    default:
      return true;
  }
};

export const getDurationInDays = (startDate: string, endDate: string) =>
  dayjs(endDate).diff(dayjs(startDate), "day");
