"use client";

import { useCallback, useSyncExternalStore } from "react";

/** Progress lives in the browser only: no account, no server. */
const KEY = "coda:progress:v1";

type Progress = {
  /** Completed steps, stored as "lesson-slug:stepIndex". */
  done: string[];
  /** The learner's latest code for each step. */
  code: Record<string, string>;
};

const empty: Progress = { done: [], code: {} };
let cache: Progress | null = null;
const listeners = new Set<() => void>();

function read(): Progress {
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(KEY);
    cache = raw ? { ...empty, ...JSON.parse(raw) } : empty;
  } catch {
    cache = empty;
  }
  return cache ?? empty;
}

function write(next: Progress) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage can be full or disabled; progress then lasts for this visit only.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const stepKey = (slug: string, step: number) => `${slug}:${step}`;

export function useProgress() {
  const progress = useSyncExternalStore(subscribe, read, () => empty);

  const markDone = useCallback((key: string) => {
    const current = read();
    if (!current.done.includes(key)) write({ ...current, done: [...current.done, key] });
  }, []);

  const saveCode = useCallback((key: string, code: string) => {
    const current = read();
    if (current.code[key] !== code) write({ ...current, code: { ...current.code, [key]: code } });
  }, []);

  const reset = useCallback(() => write(empty), []);

  return { progress, markDone, saveCode, reset };
}
