import ButtonPrimaryActions from "@/components/buttons/ButtonPrimaryActions";
import ButtonsActionsList from "@/components/buttons/ButtonsActionsList";
import FilterBar, { FilterField } from "@/components/layout/FilterBar";
import PageHeader from "@/components/layout/PageHeader";
import PageShell from "@/components/layout/PageShell";
import SectionHeading from "@/components/layout/SectionHeading";
import FilterSelect from "@/components/form/FilterSelect";
import InputMonth from "@/components/form/InputMonth";
import EmptyState from "@/components/ui/EmptyState";
import ExpenseBreakdownCard from "@/components/charts/ExpenseBreakdownCard";
import LineDiagram from "@/components/charts/LineDiagram";
import { categoryFilterOptions } from "@/constants/app";
import { BudgetContext } from "@/context/BudgetContext/useBudgetContext";
import { ModalContext } from "@/context/ModalContext/useModalContext";
import { TransactionContext } from "@/context/TransactionsContext/useTransactionsContext";
import BudgetCard from "@/features/budget/components/BudgetCard";
import BudgetItemList from "@/features/budget/components/BudgetItemList";
import TableBudget from "@/features/budget/components/TableBudget";
import { usePagination } from "@/hooks/usePagination";
import {
  getBudgetAllocation,
  getMonthlyBudgetSeries,
} from "@/utils/finance";
import { MONTH_FORMAT, getMonthLabel } from "@/utils/date";
import dayjs from "dayjs";
import { useContext } from "react";

const PER_PAGE = 5;

const BudgetPage = () => {
  const {
    allBudgets,
    category,
    month,
    resultFilterListBudget,
    setCategory,
    setMonth,
  } = useContext(BudgetContext);
  const { transactions } = useContext(TransactionContext);
  const { openAddModal } = useContext(ModalContext);

  const { currentPage, pageCount, pageItems, setCurrentPage } = usePagination(
    resultFilterListBudget,
    PER_PAGE,
  );

  const budgetSeries = getMonthlyBudgetSeries(allBudgets, transactions, month);
  const allocation = getBudgetAllocation(resultFilterListBudget);
  const hasBudgets = resultFilterListBudget.length > 0;

  return (
    <PageShell active="budget">
      <PageHeader
        title="Budget Planner"
        subtitle="Plan and monitor your monthly limits"
        actions={
          <ButtonPrimaryActions textButton="Add Budget" entity="budget" />
        }
      />

      <FilterBar>
        <FilterField>
          <InputMonth
            value={month}
            onChange={(value) =>
              setMonth(value || dayjs().format(MONTH_FORMAT))
            }
          />
        </FilterField>
        <FilterField>
          <FilterSelect
            options={categoryFilterOptions}
            label="Category"
            value={category}
            onChange={(value) => {
              setCategory(value);
              setCurrentPage(1);
            }}
          />
        </FilterField>
      </FilterBar>

      <div className="grid grid-cols-2 gap-3 pb-8 sm:gap-4 xl:grid-cols-3">
        <BudgetCard title="Total Budget" type="budget" />
        <BudgetCard title="Total Spent" type="spent" />
        <div className="col-span-2 xl:col-span-1">
          <BudgetCard title="Remaining" type="remaining" />
        </div>
      </div>

      {!hasBudgets ? (
        <EmptyState
          title="No budgets for this month"
          description={`There are no category limits for ${getMonthLabel(
            month,
          )} yet. Add a budget to start tracking your spending.`}
          actionLabel="Add Budget"
          onAction={() => openAddModal("budget")}
        />
      ) : (
        <>
          <div className="card hidden w-full overflow-hidden lg:block">
            <div className="w-full overflow-x-auto">
              <div className="min-w-[880px]">
                <TableBudget budgets={pageItems} />
              </div>
            </div>
          </div>
          <BudgetItemList budgets={pageItems} />
          <div className="pt-4">
            <ButtonsActionsList
              quantityCount={pageCount}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
            />
          </div>
        </>
      )}

      {hasBudgets ? (
        <div className="pt-8">
          <SectionHeading
            title="Budget Insights"
            subtitle="How your limits compare with actual spending"
          />
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <LineDiagram
              labels={budgetSeries.labels}
              seriesData={[
                {
                  data: budgetSeries.budget,
                  label: "Budget",
                  color: "#3366CC",
                },
                {
                  data: budgetSeries.spending,
                  label: "Spending",
                  color: "#F59E0B",
                },
              ]}
              title="Budget vs Spending"
            />
            <ExpenseBreakdownCard
              categoriesData={allocation}
              title="Budget by Category"
              text="Share of this month's budget limit by category"
            />
          </div>
        </div>
      ) : null}
    </PageShell>
  );
};

export default BudgetPage;
