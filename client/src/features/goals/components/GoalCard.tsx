import ButtonActions from "@/components/buttons/ButtonActions";
import ProgressLine from "@/components/ui/progressLine/ProgressLine";
import { GoalContext } from "@/context/GoalContext/useGoalsContext";
import { ModalContext } from "@/context/ModalContext/useModalContext";
import { useMoneyFormatter } from "@/hooks/useMoney";
import dayjs from "dayjs";
import { useContext, useId, useState } from "react";

const GoalCard = () => {
  const moneyFormatter = useMoneyFormatter();
  const { goalsResult } = useContext(GoalContext);
  const { openEditModal } = useContext(ModalContext);
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const baseId = useId();

  const toggleCard = (idRecord: string) => {
    setActiveCardId((current) => (current === idRecord ? null : idRecord));
  };

  return (
    <>
      {goalsResult.map((goal) => {
        const isOpen = activeCardId === goal.idRecord;
        const detailsId = `${baseId}-${goal.idRecord}`;

        return (
          <article
            key={goal.idRecord}
            className="flex h-full w-full flex-col gap-3 rounded-2xl bg-white p-4 shadow-card"
          >
            <button
              type="button"
              onClick={() => toggleCard(goal.idRecord)}
              aria-expanded={isOpen}
              aria-controls={detailsId}
              className="flex w-full items-start justify-between gap-3 rounded-lg text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-strong"
            >
              <span className="min-w-0">
                <span className="block truncate text-base font-semibold text-ink">
                  {goal.goalName}
                </span>
                <span className="mt-0.5 block text-xs text-muted">
                  {goal.category}
                </span>
              </span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className={`mt-0.5 shrink-0 text-muted transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              >
                <path
                  d="m6 9 6 6 6-6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
              <span>
                <span className="font-medium text-ink">
                  {moneyFormatter.format(goal.targetAmount)}
                </span>{" "}
                target
              </span>
              <span aria-hidden="true">·</span>
              <span>
                <span className="font-medium text-ink">
                  {moneyFormatter.format(goal.savedAmount)}
                </span>{" "}
                saved
              </span>
            </p>

            <div>
              <ProgressLine parsent={goal.progress} />
            </div>

            <div className="flex items-center justify-between gap-2">
              <span
                className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                  goal.status === "Ongoing"
                    ? "bg-brand-soft text-[#047857]"
                    : "bg-success text-white"
                }`}
              >
                {goal.status}
              </span>
              <span className="text-xs text-muted">
                Due {dayjs(goal.endDate).format("DD MMM YYYY")}
              </span>
            </div>

            <div
              id={detailsId}
              aria-hidden={!isOpen}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows] duration-300 ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="flex flex-wrap items-center gap-2 border-t border-line pt-3">
                  <button
                    type="button"
                    onClick={() => openEditModal("goalFunds", goal.idRecord)}
                    className="mr-auto inline-flex min-h-11 items-center rounded-lg border border-line bg-white px-3 text-sm font-medium text-ink transition hover:bg-[#f8fafc] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-strong focus-visible:ring-offset-2"
                  >
                    Add funds
                  </button>
                  <ButtonActions
                    idRecord={goal.idRecord}
                    entity="goal"
                  />
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </>
  );
};

export default GoalCard;
