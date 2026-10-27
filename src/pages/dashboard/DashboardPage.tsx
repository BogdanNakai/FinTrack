import DashboardCard from "@/features/dashboard/components/DashboardCard";
import DashboardCardRate from "@/features/dashboard/components/DashboardCardRate";
import InputMonth from "@/components/form/InputMonth";
import PageHeader from "@/components/layout/PageHeader";
import PageShell from "@/components/layout/PageShell";
import SectionHeading from "@/components/layout/SectionHeading";
import TableRecentTransactions from "@/features/dashboard/components/TableRecentTransactions";
import LineDiagram from "@/components/charts/LineDiagram";
import ExpenseBreakdownCard from "@/components/charts/ExpenseBreakdownCard";
import { TransactionContext } from "@/context/TransactionsContext/useTransactionsContext";
import { useContext, useState } from "react";
import dayjs from "dayjs";
import { MONTH_FORMAT, getMonthLabel } from "@/utils/date";
import {
  getExpenseBreakdown,
  getMonthlySeries,
  getPercentChange,
  getTotals,
  getTransactionsForMonth,
} from "@/utils/finance";

const DashboardPage = () => {
  const { transactions } = useContext(TransactionContext);
  const [month, setMonth] = useState(dayjs().format(MONTH_FORMAT));

  const previousMonth = dayjs(`${month}-01`)
    .subtract(1, "month")
    .format(MONTH_FORMAT);
  const currentTransactions = getTransactionsForMonth(transactions, month);
  const previousTransactions = getTransactionsForMonth(
    transactions,
    previousMonth,
  );

  const totals = getTotals(currentTransactions);
  const previousTotals = getTotals(previousTransactions);
  const rate =
    totals.income > 0 ? Math.round((totals.balance / totals.income) * 100) : 0;
  const previousRate =
    previousTotals.income > 0
      ? Math.round(
          (previousTotals.balance / previousTotals.income) * 100,
        )
      : 0;

  const monthlySeries = getMonthlySeries(transactions, month);
  const expenseBreakdown = getExpenseBreakdown(currentTransactions);

  return (
    <PageShell active="dashboard">
      <PageHeader
        title="Overview"
        subtitle={`Your finances for ${getMonthLabel(month)}`}
        actions={
          <div className="w-[160px] max-w-full">
            <InputMonth
              value={month}
              onChange={(value) =>
                setMonth(value || dayjs().format(MONTH_FORMAT))
              }
            />
          </div>
        }
      />

      <div className="grid grid-cols-2 gap-3 pb-8 sm:gap-4 xl:grid-cols-4">
        <DashboardCard
          title="Monthly Balance"
          balanse={totals.balance}
          growth={getPercentChange(totals.balance, previousTotals.balance)}
        />
        <DashboardCard
          title="Monthly Income"
          balanse={totals.income}
          growth={getPercentChange(totals.income, previousTotals.income)}
        />
        <DashboardCard
          title="Monthly Expenses"
          balanse={totals.expense}
          growth={getPercentChange(totals.expense, previousTotals.expense)}
          positiveIsGood={false}
        />
        <DashboardCardRate
          title="Savings Rate"
          balanse={rate}
          growth={getPercentChange(rate, previousRate)}
          hint="Share of income kept after expenses"
        />
      </div>

      <SectionHeading
        title="Spending Overview"
        subtitle="Income and expenses across recent months"
      />
      <div className="grid grid-cols-1 gap-5 pb-8 lg:grid-cols-2">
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
          title="Income vs Expense"
        />
        <ExpenseBreakdownCard
          categoriesData={expenseBreakdown}
          title="Expense Breakdown"
          text="This month's spending by category"
        />
      </div>

      <TableRecentTransactions />
    </PageShell>
  );
};

export default DashboardPage;
