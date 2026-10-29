import type { ISelectOption } from "@/components/form/Form.type";
import type { TCategory, TCurrency, TStatusGoal } from "@/types/category.type";

export const categoryOptions = [
  { value: "Savings Account", label: "Savings Account" },
  { value: "Health & Fitness", label: "Health & Fitness" },
  { value: "Bills & Utilities", label: "Bills & Utilities" },
  { value: "Freelance", label: "Freelance" },
  { value: "Investment", label: "Investment" },
  { value: "Shopping", label: "Shopping" },
  { value: "Transport", label: "Transport" },
  { value: "Salary", label: "Salary" },
  { value: "Food & Dining", label: "Food & Dining" },
  { value: "Entertainment", label: "Entertainment" },
  { value: "Education", label: "Education" },
  { value: "Others", label: "Others" },
] satisfies ReadonlyArray<ISelectOption>;

export const categoryFilterOptions = [
  { value: "All Categories", label: "All Categories" },
  ...categoryOptions,
] satisfies ReadonlyArray<ISelectOption>;

export const transactionTypeOptions = [
  { value: "Income", label: "Income" },
  { value: "Expense", label: "Expense" },
] satisfies ReadonlyArray<ISelectOption>;

export const transactionTypeFilterOptions = [
  { value: "All Type", label: "All Type" },
  ...transactionTypeOptions,
] satisfies ReadonlyArray<ISelectOption>;

export const goalStatusOptions = [
  { value: "Ongoing", label: "Ongoing" },
  { value: "Completed", label: "Completed" },
] satisfies ReadonlyArray<ISelectOption>;

export const goalStatusFilterOptions = [
  { value: "All Status", label: "All Status" },
  ...goalStatusOptions,
] satisfies ReadonlyArray<ISelectOption>;

export const timePeriodOptions = [
  { value: "All Time", label: "All Time" },
  { value: "Weekly", label: "Weekly" },
  { value: "Monthly", label: "Monthly" },
  { value: "Quarterly", label: "Quarterly" },
  { value: "Yearly", label: "Yearly" },
] satisfies ReadonlyArray<ISelectOption>;

export const sortOptions = [
  { value: "Newest First", label: "Newest First" },
  { value: "Oldest First", label: "Oldest First" },
  { value: "Highest Amount", label: "Highest Amount" },
  { value: "Lowest Amount", label: "Lowest Amount" },
] satisfies ReadonlyArray<ISelectOption>;

export const dateRangeOptions = [
  { value: "Today", label: "Today" },
  { value: "This Week", label: "This Week" },
  { value: "This Month", label: "This Month" },
  { value: "Last Month", label: "Last Month" },
  { value: "Last 3 Months", label: "Last 3 Months" },
  { value: "All Time", label: "All Time" },
] satisfies ReadonlyArray<ISelectOption>;

export const currencyOptions = [
  { value: "INR", label: "INR (₹)" },
  { value: "USD", label: "USD ($)" },
  { value: "EUR", label: "EUR (€)" },
] satisfies ReadonlyArray<ISelectOption>;

const categoryColors: Record<TCategory, { color: string; darkColor: string }> = {
  "Food & Dining": { color: "#FBBF24", darkColor: "#B45309" },
  Transport: { color: "#3B82F6", darkColor: "#1D4ED8" },
  Entertainment: { color: "#EF4444", darkColor: "#B91C1C" },
  Shopping: { color: "#22C55E", darkColor: "#15803D" },
  "Bills & Utilities": { color: "#8B5CF6", darkColor: "#6D28D9" },
  "Health & Fitness": { color: "#EC4899", darkColor: "#BE185D" },
  Education: { color: "#06B6D4", darkColor: "#0E7490" },
  Others: { color: "#64748B", darkColor: "#334155" },
  Investment: { color: "#F59E0B", darkColor: "#B45309" },
  Freelance: { color: "#10B981", darkColor: "#047857" },
  Salary: { color: "#00B894", darkColor: "#00B08D" },
  "Savings Account": { color: "#6366F1", darkColor: "#4338CA" },
};

export const getCategoryColor = (category: TCategory) =>
  categoryColors[category] ?? categoryColors.Others;

export const getCategoryLabel = (category: TCategory) =>
  categoryOptions.find((item) => item.value === category)?.label ?? category;

export const categoryColorList = categoryOptions.map(({ value }) => ({
  label: value,
  ...getCategoryColor(value as TCategory),
}));

const currencyLocales: Record<TCurrency, string> = {
  INR: "en-IN",
  USD: "en-US",
  EUR: "de-DE",
};

export const createMoneyFormatter = (currency: TCurrency) =>
  new Intl.NumberFormat(currencyLocales[currency] ?? "en-IN", {
    style: "currency",
    currency,
    currencySign: "standard",
    maximumFractionDigits: 0,
  });

export const createCompactMoneyFormatter = (currency: TCurrency) =>
  new Intl.NumberFormat(currencyLocales[currency] ?? "en-IN", {
    style: "currency",
    currency,
    notation: "compact",
    maximumFractionDigits: 1,
  });


export const statusLabel = (status: TStatusGoal) =>
  status === "Completed" ? "Completed" : "Ongoing";
