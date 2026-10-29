import { useMemo } from "react";
import {
  createCompactMoneyFormatter,
  createMoneyFormatter,
} from "@/constants/app";
import { usePreferences } from "./usePreferences";
import type { TCurrency } from "@/types/category.type";

export const currencySymbols: Record<TCurrency, string> = {
  INR: "₹",
  USD: "$",
  EUR: "€",
};

export const usePreferredCurrency = (): TCurrency =>
  usePreferences().currency;

export const useMoneyFormatter = () => {
  const currency = usePreferredCurrency();

  return useMemo(() => createMoneyFormatter(currency), [currency]);
};

export const useCompactMoneyFormatter = () => {
  const currency = usePreferredCurrency();

  return useMemo(() => createCompactMoneyFormatter(currency), [currency]);
};
