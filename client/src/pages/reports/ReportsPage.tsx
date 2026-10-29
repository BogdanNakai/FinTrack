import ButtonPrimary from "@/components/buttons/ButtonPrimary";
import ChartsBarsCard from "@/components/charts/ChartsBarsCard";
import ExpenseBreakdownCard from "@/components/charts/ExpenseBreakdownCard";
import LineDiagram from "@/components/charts/LineDiagram";
import FilterSelect from "@/components/form/FilterSelect";
import FilterBar, { FilterField } from "@/components/layout/FilterBar";
import PageHeader from "@/components/layout/PageHeader";
import PageShell from "@/components/layout/PageShell";
import EmptyState from "@/components/ui/EmptyState";
import {
  categoryFilterOptions,
  getCategoryColor,
  timePeriodOptions,
} from "@/constants/app";
import { ModalContext } from "@/context/ModalContext/useModalContext";
import { TransactionContext } from "@/context/TransactionsContext/useTransactionsContext";
import type { TCategory, TTimePeriod } from "@/types/category.type";
import { MONTH_FORMAT, isDateInPeriod } from "@/utils/date";
import { exportTransactionsCsv } from "@/utils/export";
import {
  getCategoryAmounts,
  getExpenseBreakdown,
  getMonthlySeries,
} from "@/utils/finance";
import dayjs from "dayjs";
import { useContext, useMemo, useState } from "react";

const ReportsPage = () => {
  const { transactions } = useContext(TransactionContext);
  const { showNotification, openAddModal } = useContext(ModalContext);
  const [timePeriod, setTimePeriod] = useState<TTimePeriod>("All Time");
  const [category, setCategory] = useState("All Categories");

  const filteredTransactions = useMemo(
    () =>
      transactions.filter(
        (transaction) =>
          isDateInPeriod(transaction.date, timePeriod) &&
          (category === "All Categories" ||
            transaction.category === category),
      ),
    [transactions, timePeriod, category],
  );

  const monthlySeries = getMonthlySeries(
    filteredTransactions,
    dayjs().format(MONTH_FORMAT),
  );
  const topExpenses = getExpenseBreakdown(filteredTransactions).slice(0, 5);
  const categorySpending = getCategoryAmounts(
    filteredTransactions,
    "Expense",
  )
    .slice(0, 5)
    .map((item) => ({
      label: item.label,
      value: item.amount,
      color: getCategoryColor(item.label as TCategory).color,
    }));

  const hasData = filteredTransactions.length > 0;
  const count = filteredTransactions.length;

  const handleExport = () => {
    if (!hasData) return;

    exportTransactionsCsv(filteredTransactions);
    showNotification("success", "Report exported successfully!");
  };

  const resetFilters = () => {
    setTimePeriod("All Time");
    setCategory("All Categories");
  };

  return (
    <PageShell active="reports">
      <PageHeader
        title="Reports"
        subtitle={`${count} transaction${count === 1 ? "" : "s"} in the selected period`}
        actions={
          <ButtonPrimary
            type="button"
            textButton="Export CSV"
            onClick={handleExport}
            disabled={!hasData}
          />
        }
      />

      <FilterBar>
        <FilterField>
          <FilterSelect
            options={timePeriodOptions}
            label="Time Period"
            value={timePeriod}
            onChange={(value) => setTimePeriod(value as TTimePeriod)}
          />
        </FilterField>
        <FilterField>
          <FilterSelect
            options={categoryFilterOptions}
            label="Category"
            value={category}
            onChange={setCategory}
          />
        </FilterField>
      </FilterBar>

      {!hasData ? (
        <EmptyState
          title={
            transactions.length === 0
              ? "No transactions to report yet"
              : "No data for these filters"
          }
          description={
            transactions.length === 0
              ? "Add a few transactions and your reports will build themselves."
              : "Try a wider time period or a different category to see results."
          }
          actionLabel={
            transactions.length === 0 ? "Add Transaction" : "Reset Filters"
          }
          onAction={
            transactions.length === 0
              ? () => openAddModal("transaction")
              : resetFilters
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <ExpenseBreakdownCard
            categoriesData={topExpenses}
            title="Top 5 Expenses"
            text="Share of total expenses by category"
          />
          <ChartsBarsCard
            data={categorySpending}
            title="Spending by Category"
          />
          <div className="lg:col-span-2">
            <LineDiagram
              labels={monthlySeries.labels}
              seriesData={[
                {
                  data: monthlySeries.income,
                  label: "Income",
                  color: "#00A383",
                },
                {
                  data: monthlySeries.expense,
                  label: "Expense",
                  color: "#EF4444",
                },
              ]}
              title="Monthly Trend"
              subtitle="Income and expenses over time"
            />
          </div>
        </div>
      )}
    </PageShell>
  );
};

export default ReportsPage;
