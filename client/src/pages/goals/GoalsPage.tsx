import ButtonPrimaryActions from "@/components/buttons/ButtonPrimaryActions";
import ExpenseBreakdownCard from "@/components/charts/ExpenseBreakdownCard";
import FilterSelect from "@/components/form/FilterSelect";
import FilterBar, { FilterField } from "@/components/layout/FilterBar";
import PageHeader from "@/components/layout/PageHeader";
import PageShell from "@/components/layout/PageShell";
import SectionHeading from "@/components/layout/SectionHeading";
import EmptyState from "@/components/ui/EmptyState";
import { goalStatusFilterOptions, timePeriodOptions } from "@/constants/app";
import { GoalContext } from "@/context/GoalContext/useGoalsContext";
import { ModalContext } from "@/context/ModalContext/useModalContext";
import GoalCard from "@/features/goals/components/GoalCard";
import GoalProgressCard from "@/features/goals/components/GoalProgressCard";
import type { TTimePeriod } from "@/types/category.type";
import { getGoalStatusBreakdown } from "@/utils/goals";
import { useContext } from "react";

const GoalsPage = () => {
  const {
    goals,
    goalsResult,
    timePeriod,
    goalStatus,
    setTimePeriod,
    setGoalStatus,
  } = useContext(GoalContext);
  const { openAddModal } = useContext(ModalContext);

  const hasGoals = goalsResult.length > 0;

  return (
    <PageShell active="goals">
      <PageHeader
        title="Financial Goals"
        subtitle="Set, track, and achieve your financial targets"
        actions={<ButtonPrimaryActions textButton="Add Goal" entity="goal" />}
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
            options={goalStatusFilterOptions}
            label="Status"
            value={goalStatus}
            onChange={setGoalStatus}
          />
        </FilterField>
      </FilterBar>

      {hasGoals ? (
        <div className="grid grid-cols-1 gap-5 pb-8 sm:grid-cols-2 xl:grid-cols-3">
          <GoalCard />
        </div>
      ) : (
        <EmptyState
          title={
            goals.length === 0
              ? "No goals yet"
              : "No goals match these filters"
          }
          description={
            goals.length === 0
              ? "Create your first savings goal and track progress automatically."
              : "Adjust the time period or status, or create a new goal to get started."
          }
          actionLabel="Add Goal"
          onAction={() => openAddModal("goal")}
        />
      )}

      {hasGoals ? (
        <div>
          <SectionHeading
            title="Goal Progress Overview"
            subtitle="How close you are to each target"
          />
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <GoalProgressCard />
            <ExpenseBreakdownCard
              categoriesData={getGoalStatusBreakdown(goalsResult)}
              title="Completed vs Ongoing Goals"
              text="Distribution of goals matching the current filters"
            />
          </div>
        </div>
      ) : null}
    </PageShell>
  );
};

export default GoalsPage;
