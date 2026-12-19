"use client";

import { useCallback, useSyncExternalStore } from "react";

const KEY = "srg:favorites";
const EVENT = "srg:favorites-change";
const EMPTY: string[] = [];

let lastRaw: string | null = null;
let lastValue: string[] = EMPTY;

function read(): string[] {
  try {
    const raw = window.localStorage.getItem(KEY) ?? "[]";
    if (raw !== lastRaw) {
      const parsed: unknown = JSON.parse(raw);
      lastRaw = raw;
      lastValue = Array.isArray(parsed)
        ? parsed.filter((x): x is string => typeof x === "string")
        : EMPTY;
    }
    return lastValue;
  } catch {
    return EMPTY;
  }
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT, callback);
  };
}

export function useFavorites() {
  const favorites = useSyncExternalStore(subscribe, read, () => EMPTY);

  const toggle = useCallback((slug: string) => {
    const current = read();
    const next = current.includes(slug)
      ? current.filter((s) => s !== slug)
      : [...current, slug];
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* brauzer saqlashga ruxsat bermasa, jim o'tamiz */
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return { favorites, toggle };
}
