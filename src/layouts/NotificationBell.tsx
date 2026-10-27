import notifiaction from "@/assets/icon_notifiaction.svg";
import { BudgetContext } from "@/context/BudgetContext/useBudgetContext";
import { GoalContext } from "@/context/GoalContext/useGoalsContext";
import { TransactionContext } from "@/context/TransactionsContext/useTransactionsContext";
import { usePreferences } from "@/hooks/usePreferences";
import { getSpendByCategory, getTransactionsForMonth } from "@/utils/finance";
import { getMonthLabel } from "@/utils/date";
import dayjs from "dayjs";
import { useContext, useEffect, useId, useRef, useState } from "react";

interface INotification {
  id: string;
  text: string;
  tone: "warning" | "success" | "info";
}

const NotificationBell = () => {
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const { allBudgets, month } = useContext(BudgetContext);
  const { goals } = useContext(GoalContext);
  const { transactions } = useContext(TransactionContext);
  const { budgetAlerts, goalReminders } = usePreferences();

  const spending = getSpendByCategory(transactions, month);
  const monthTransactions = getTransactionsForMonth(transactions, month);
  const notifications: INotification[] = [];

  if (budgetAlerts) {
    allBudgets
      .filter(
        (budget) =>
          budget.month === month &&
          (spending[budget.category] ?? 0) > budget.budgetLimit,
      )
      .forEach((budget) => {
        notifications.push({
          id: `budget-${budget.idRecord}`,
          text: `${budget.category} budget exceeded for ${getMonthLabel(month)}.`,
          tone: "warning",
        });
      });
  }

  if (goalReminders) {
    goals
      .filter((goal) => goal.status === "Completed")
      .forEach((goal) => {
        notifications.push({
          id: `goal-done-${goal.idRecord}`,
          text: `Goal "${goal.goalName}" is completed.`,
          tone: "success",
        });
      });

    goals
      .filter((goal) => {
        const daysLeft = dayjs(goal.endDate).diff(dayjs(), "day");
        return goal.status !== "Completed" && daysLeft >= 0 && daysLeft <= 7;
      })
      .forEach((goal) => {
        notifications.push({
          id: `goal-due-${goal.idRecord}`,
          text: `Goal "${goal.goalName}" is due on ${dayjs(goal.endDate).format("DD MMM YYYY")}.`,
          tone: "info",
        });
      });
  }

  if (monthTransactions.length === 0) {
    notifications.push({
      id: "no-transactions",
      text: `No transactions recorded for ${getMonthLabel(month)}.`,
      tone: "info",
    });
  }

  useEffect(() => {
    if (!isOpen) return;

    panelRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const closePanel = () => {
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-label={
          notifications.length > 0
            ? `Notifications, ${notifications.length} new`
            : "Notifications, no new items"
        }
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
        className="relative flex h-11 w-11 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
      >
        <img src={notifiaction} alt="" aria-hidden="true" />
        {notifications.length > 0 ? (
          <span
            aria-hidden="true"
            className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 text-[10px] font-semibold text-white"
          >
            {notifications.length > 9 ? "9+" : notifications.length}
          </span>
        ) : null}
      </button>
      {isOpen ? (
        <>
          <button
            type="button"
            aria-hidden="true"
            tabIndex={-1}
            className="fixed inset-0 z-40 cursor-default"
            onClick={closePanel}
          />
          <div
            ref={panelRef}
            id={panelId}
            role="dialog"
            aria-modal="false"
            aria-label="Notifications"
            tabIndex={-1}
            className="absolute right-0 top-12 z-50 w-[min(340px,calc(100vw-2rem))] rounded-xl bg-white p-4 shadow-popover focus:outline-none"
          >
            <p className="pb-2 text-sm font-semibold text-ink">
              Notifications
            </p>
            <ul className="grid max-h-80 gap-2 overflow-y-auto">
              {notifications.length === 0 ? (
                <li className="rounded-lg bg-[#f8fafc] px-3 py-4 text-center text-sm text-muted">
                  You are all caught up.
                </li>
              ) : (
                notifications.map((notification) => (
                  <li
                    key={notification.id}
                    className={`rounded-lg px-3 py-2.5 text-sm leading-snug ${
                      notification.tone === "warning"
                        ? "bg-warning-soft text-[#92400e]"
                        : notification.tone === "success"
                          ? "bg-success-soft text-[#065f46]"
                          : "bg-[#f1f5f9] text-[#334155]"
                    }`}
                  >
                    {notification.text}
                  </li>
                ))
              )}
            </ul>
          </div>
        </>
      ) : null}
    </div>
  );
};

export default NotificationBell;
