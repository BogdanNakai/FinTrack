import { useSyncExternalStore } from "react";
import { useActiveUserId } from "./useActiveUserId";
import {
  defaultPreferences,
  getPreferences,
  subscribePreferencesChange,
} from "@/services/preferences";
import type { IUserPreferences } from "@/types/user.types";

export const usePreferences = (): IUserPreferences => {
  const userId = useActiveUserId();

  return useSyncExternalStore(
    subscribePreferencesChange,
    () => getPreferences(userId),
    () => defaultPreferences,
  );
};
