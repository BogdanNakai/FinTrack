import ButtonPrimary from "@/components/buttons/ButtonPrimary";
import ButtonRemove from "@/components/buttons/ButtonRemove";
import ButtonLogout from "@/components/buttons/ButtonLogout";
import ButtonCancel from "@/components/buttons/ButtonCancel";
import ButtonChanges from "@/components/buttons/ButtonChanges";
import Modal from "@/components/modal/Modal";
import { currencyOptions } from "@/constants/app";
import { ModalContext } from "@/context/ModalContext/useModalContext";
import { useActions } from "@/hooks/useActions";
import { getActiveUser } from "@/services/auth";
import {
  getPreferences,
  savePreferences,
} from "@/services/preferences";
import { exportUserDataJson } from "@/utils/export";
import type { IUserPreferences } from "@/types/user.types";
import { useAppSelector } from "@/app/hooks";
import { useContext, useState } from "react";

const preferenceLabels: Array<{
  key: keyof Pick<IUserPreferences, "budgetAlerts" | "goalReminders">;
  label: string;
  description: string;
}> = [
  {
    key: "budgetAlerts",
    label: "Budget limit alerts",
    description: "Warn me when spending exceeds a category limit.",
  },
  {
    key: "goalReminders",
    label: "Goal reminders",
    description: "Show completed goals and goals due within a week.",
  },
];

const ProfileSettingsCard = () => {
  const user = getActiveUser();
  const { showNotification } = useContext(ModalContext);
  const { clearUserTransactions, clearUserBudgets, clearUserGoals } =
    useActions();
  const transactions = useAppSelector((state) => state.transactions.transactions);
  const budgets = useAppSelector((state) => state.budgets.budgets);
  const goals = useAppSelector((state) => state.goals.goals);

  const [preferences, setPreferences] = useState<IUserPreferences>(() =>
    user ? getPreferences(user.id) : getPreferences(""),
  );
  const [isClearOpen, setIsClearOpen] = useState(false);

  const userTransactions = user
    ? transactions.filter((transaction) => transaction.idUser === user.id)
    : [];
  const userBudgets = user
    ? budgets.filter((budget) => budget.idUser === user.id)
    : [];
  const userGoals = user ? goals.filter((goal) => goal.idUser === user.id) : [];

  if (!user) return null;

  const updatePreferences = (next: IUserPreferences) => {
    setPreferences(next);
    savePreferences(user.id, next);
  };

  const togglePreference = (key: (typeof preferenceLabels)[number]["key"]) => {
    updatePreferences({ ...preferences, [key]: !preferences[key] });
  };

  const handleExport = () => {
    exportUserDataJson({
      user: { id: user.id, name: user.name, email: user.email },
      transactions: userTransactions,
      budgets: userBudgets,
      goals: userGoals,
      preferences,
    });
    showNotification("success", "Your data has been exported.");
  };

  const handleClearData = () => {
    clearUserTransactions(user.id);
    clearUserBudgets(user.id);
    clearUserGoals(user.id);
    setIsClearOpen(false);
    showNotification("success", "Your financial data has been cleared.");
  };

  const recordSummary = `${userTransactions.length} transaction${
    userTransactions.length === 1 ? "" : "s"
  }, ${userBudgets.length} budget${
    userBudgets.length === 1 ? "" : "s"
  } and ${userGoals.length} goal${userGoals.length === 1 ? "" : "s"}`;

  return (
    <>
      <div className="card w-full max-w-[600px] p-5 md:p-6">
        <h2 className="text-lg font-semibold tracking-tight text-ink">
          Preferences
        </h2>
        <p className="mt-1 text-sm text-muted">
          Applies to your account on this device.
        </p>

        <div className="grid gap-5 pt-5">
          <div className="grid gap-1.5">
            <label
              htmlFor="preferred-currency"
              className="text-sm font-medium text-ink"
            >
              Preferred currency
            </label>
            <select
              id="preferred-currency"
              value={preferences.currency}
              onChange={(event) =>
                updatePreferences({
                  ...preferences,
                  currency: event.target.value as IUserPreferences["currency"],
                })
              }
              className="min-h-11 rounded-lg border border-line bg-white px-3 text-sm text-ink transition hover:border-brand-strong focus:outline-none focus-visible:border-brand-strong focus-visible:ring-2 focus-visible:ring-brand-strong/30"
            >
              {currencyOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <fieldset className="grid gap-2">
            <legend className="pb-1 text-sm font-medium text-ink">
              Notifications
            </legend>
            {preferenceLabels.map((item) => (
              <label
                key={item.key}
                className="flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border border-line px-3 py-2.5 transition hover:border-brand-strong/50 hover:bg-[#f8fafc]"
              >
                <input
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#047857]"
                  checked={preferences[item.key]}
                  onChange={() => togglePreference(item.key)}
                />
                <span>
                  <span className="block text-sm text-ink">{item.label}</span>
                  <span className="block text-xs text-muted">
                    {item.description}
                  </span>
                </span>
              </label>
            ))}
          </fieldset>
        </div>

        <hr className="my-6 border-line" />

        <h2 className="text-lg font-semibold tracking-tight text-ink">
          Data & account
        </h2>
        <p className="mt-1 text-sm text-muted">
          Your records are stored only in this browser. Export a backup before
          clearing them.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-4">
          <ButtonPrimary
            type="button"
            textButton="Export Data"
            onClick={handleExport}
          />
          <ButtonRemove
            type="button"
            textButton="Clear My Data"
            onClick={() => setIsClearOpen(true)}
          />
          <ButtonLogout textButton="Log Out" />
        </div>
      </div>

      {isClearOpen ? (
        <Modal
          title="Clear your data?"
          onClose={() => setIsClearOpen(false)}
          widthClass="max-w-[520px]"
        >
          <p className="pb-5 text-center text-sm leading-relaxed text-muted">
            This permanently deletes {recordSummary} for{" "}
            <span className="font-medium text-ink">{user.name}</span>. Your
            profile and preferences stay intact.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <ButtonCancel
              textButton="Cancel"
              onClick={() => setIsClearOpen(false)}
            />
            <ButtonChanges
              textButton="Export First"
              onClick={handleExport}
            />
            <ButtonRemove textButton="Clear Data" onClick={handleClearData} />
          </div>
        </Modal>
      ) : null}
    </>
  );
};

export default ProfileSettingsCard;
