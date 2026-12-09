import { useEffect, useState } from "react";

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage not available, ignore
    }
  }, [key, value]);

  return [value, setValue];
}

export const DEFAULT_SETTINGS = {
  displayName: "",
  defaultStock: "NABIL",
  defaultForecastDays: 7,
  priceAlerts: true,
  weeklyDigest: false,
};

export function useSettings() {
  const [stored, setStored] = useLocalStorage("nepse-settings", DEFAULT_SETTINGS);
  return [{ ...DEFAULT_SETTINGS, ...stored }, setStored];
}