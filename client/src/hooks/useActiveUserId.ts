import { useSyncExternalStore } from "react";
import { subscribeAuthChange } from "@/services/authEvents";
import { getStorage } from "@/services/localStorage";
import { STORAGE_KEYS } from "@/services/storageKeys";

const getActiveUserId = (): string =>
  getStorage<string>(STORAGE_KEYS.ACTIVE_USER_ID, "");

const getServerSnapshot = (): string => "";

export const useActiveUserId = (): string =>
  useSyncExternalStore(
    subscribeAuthChange,
    getActiveUserId,
    getServerSnapshot,
  );
