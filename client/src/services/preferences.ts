import { getStorage, setStorage } from "./localStorage";
import { STORAGE_KEYS } from "./storageKeys";
import type { IUserPreferences } from "@/types/user.types";

const { PREFERENCES } = STORAGE_KEYS;

export const defaultPreferences: IUserPreferences = {
  budgetAlerts: true,
  goalReminders: true,
  currency: "INR",
};

type PreferenceStore = Record<string, IUserPreferences>;

const cache = new Map<string, IUserPreferences>();
const listeners = new Set<() => void>();

export const subscribePreferencesChange = (
  listener: () => void,
): (() => void) => {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
};

const emitPreferencesChange = (): void => {
  listeners.forEach((listener) => listener());
};

export const getPreferences = (userId: string): IUserPreferences => {
  if (!userId) return defaultPreferences;

  const cached = cache.get(userId);

  if (cached) return cached;

  const store = getStorage<PreferenceStore>(PREFERENCES, {});
  const preferences = { ...defaultPreferences, ...store[userId] };

  cache.set(userId, preferences);

  return preferences;
};

export const savePreferences = (
  userId: string,
  preferences: IUserPreferences,
): void => {
  const store = getStorage<PreferenceStore>(PREFERENCES, {});

  setStorage(PREFERENCES, { ...store, [userId]: preferences });
  cache.set(userId, preferences);
  emitPreferencesChange();
};
