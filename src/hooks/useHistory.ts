"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export interface HistoryItem<T> {
  id: string;
  ts: number;
  label: string;
  data: T;
}

const MAX_ITEMS = 10;
const prefix = "seo-hub:history:";

function read<T>(key: string): HistoryItem<T>[] {
  try {
    const raw = localStorage.getItem(prefix + key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
function write<T>(key: string, items: HistoryItem<T>[]) {
  try {
    localStorage.setItem(prefix + key, JSON.stringify(items));
  } catch {
    /* quota or privacy mode */
  }
}

/**
 * localStorage-backed history (max 10).
 * Pass the current state as `current` (or null when pristine/empty): it is auto-saved
 * 1.5s after the last change, skipping duplicates of the newest entry.
 */
export function useHistory<T>(key: string, current: T | null, label: (v: T) => string) {
  const [items, setItems] = useState<HistoryItem<T>[]>([]);
  const labelRef = useRef(label);
  useEffect(() => {
    labelRef.current = label;
  });

  useEffect(() => {
    // Browser-only storage must be read after mount to keep SSR/hydration markup identical.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setItems(read<T>(key));
  }, [key]);

  const serialized = useMemo(() => (current == null ? null : JSON.stringify(current)), [current]);

  useEffect(() => {
    if (serialized == null) return;
    const timer = setTimeout(() => {
      const prev = read<T>(key);
      if (prev[0] && JSON.stringify(prev[0].data) === serialized) return;
      const data = JSON.parse(serialized) as T;
      const next = [
        { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, ts: Date.now(), label: labelRef.current(data), data },
        ...prev,
      ].slice(0, MAX_ITEMS);
      write(key, next);
      setItems(next);
    }, 1500);
    return () => clearTimeout(timer);
  }, [serialized, key]);

  const remove = useCallback(
    (id: string) => {
      const next = read<T>(key).filter((i) => i.id !== id);
      write(key, next);
      setItems(next);
    },
    [key],
  );
  const clear = useCallback(() => {
    write(key, []);
    setItems([]);
  }, [key]);

  return { items, remove, clear };
}
