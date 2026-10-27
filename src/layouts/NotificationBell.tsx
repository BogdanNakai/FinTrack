import notifiaction from "@/assets/icon_notifiaction.svg";
import { BudgetContext } from "@/context/BudgetContext/useBudgetContext";
import { GoalContext } from "@/context/GoalContext/useGoalsContext";
import { TransactionContext } from "@/context/TransactionsContext/useTransactionsContext";
import { usePreferences } from "@/hooks/usePreferences";
import { useActiveUserId } from "@/hooks/useActiveUserId";
import { getStorage, setStorage } from "@/services/localStorage";
import { STORAGE_KEYS } from "@/services/storageKeys";
import { getSpendByCategory, getTransactionsForMonth } from "@/utils/finance";
import { getMonthLabel } from "@/utils/date";
import dayjs from "dayjs";
import { useContext, useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";

interface INotification {
  id: string;
  text: string;
  tone: "warning" | "success" | "info";
  href: string;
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
  const idUser = useActiveUserId();
  const [readIds, setReadIds] = useState<string[]>(() => {
    const stored = getStorage<Record<string, string[]>>(
      STORAGE_KEYS.NOTIFICATIONS_READ,
      {},
    );

    return stored[idUser] ?? [];
  });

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
          href: "/budget",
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
          href: "/goals",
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
          href: "/goals",
        });
      });
  }

  if (monthTransactions.length === 0) {
    notifications.push({
      id: "no-transactions",
      text: `No transactions recorded for ${getMonthLabel(month)}.`,
      tone: "info",
      href: "/transactions",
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

  const unreadCount = notifications.filter(
    (notification) => !readIds.includes(notification.id),
  ).length;

  const persistReadIds = (nextIds: string[]) => {
    setReadIds(nextIds);
    const stored = getStorage<Record<string, string[]>>(
      STORAGE_KEYS.NOTIFICATIONS_READ,
      {},
    );

    setStorage(STORAGE_KEYS.NOTIFICATIONS_READ, {
      ...stored,
      [idUser]: nextIds,
    });
  };

  const markAsRead = (id: string) => {
    if (readIds.includes(id)) return;
    persistReadIds([...readIds, id]);
  };

  const markAllAsRead = () => {
    persistReadIds([
      ...new Set([...readIds, ...notifications.map(({ id }) => id)]),
    ]);
  };

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-label={
          unreadCount > 0
            ? `Notifications, ${unreadCount} unread`
            : "Notifications, no unread items"
        }
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
        className="relative flex h-11 w-11 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-strong focus-visible:ring-offset-2"
      >
        <img src={notifiaction} alt="" aria-hidden="true" />
        {unreadCount > 0 ? (
          <span
            aria-hidden="true"
            className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#b91c1c] px-1 text-[10px] font-semibold text-white tabular-nums"
          >
            {unreadCount > 9 ? "9+" : unreadCount}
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
            className="fixed inset-x-4 top-[4.5rem] z-50 rounded-xl bg-white p-4 shadow-popover focus:outline-none sm:absolute sm:inset-x-auto sm:right-0 sm:top-12 sm:w-[340px]"
          >
            <div className="flex items-center justify-between gap-2 pb-2">
              <p className="text-sm font-semibold text-ink">Notifications</p>
              {unreadCount > 0 ? (
                <button
                  type="button"
                  onClick={markAllAsRead}
                  className="min-h-8 rounded px-2 text-xs font-medium text-brand-strong transition hover:bg-[#ecfdf5] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-strong focus-visible:ring-offset-1"
                >
                  Mark all as read
                </button>
              ) : null}
            </div>
            <ul className="grid max-h-80 gap-2 overflow-y-auto">
              {notifications.length === 0 ? (
                <li className="rounded-lg bg-[#f8fafc] px-3 py-4 text-center text-sm text-muted">
                  You are all caught up.
                </li>
              ) : (
                notifications.map((notification) => {
                  const isRead = readIds.includes(notification.id);

                  return (
                    <li key={notification.id}>
                      <Link
                        to={notification.href}
                        onClick={() => {
                          markAsRead(notification.id);
                          setIsOpen(false);
                        }}
                        className={`flex items-start gap-2 rounded-lg px-3 py-2.5 text-sm leading-snug transition hover:brightness-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-strong focus-visible:ring-offset-1 ${
                          notification.tone === "warning"
                            ? "bg-warning-soft text-[#92400e]"
                            : notification.tone === "success"
                              ? "bg-success-soft text-[#065f46]"
                              : "bg-[#f1f5f9] text-[#334155]"
                        } ${isRead ? "opacity-70" : ""}`}
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                            isRead
                              ? "bg-transparent"
                              : notification.tone === "warning"
                                ? "bg-[#b45309]"
                                : notification.tone === "success"
                                  ? "bg-[#047857]"
                                  : "bg-[#475569]"
                          }`}
                        />
                        <span>
                          <span className="sr-only">
                            {isRead ? "Read: " : "Unread: "}
                          </span>
                          {notification.text}
                        </span>
                      </Link>
                    </li>
                  );
                })
              )}
            </ul>
          </div>
        </>
      ) : null}
    </div>
  );
};

export default NotificationBell;
