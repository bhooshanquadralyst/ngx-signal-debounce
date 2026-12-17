import { effect, signal, Signal, untracked } from '@angular/core';

export function debouncedSignal<T>(sourceSignal: Signal<T>, delayMs: number = 300): Signal<T> {
  const debounced = signal<T>(untracked(() => sourceSignal()));
  effect((onCleanup) => {
    const value = sourceSignal();
    const timer = setTimeout(() => debounced.set(value), delayMs);
    onCleanup(() => clearTimeout(timer));
  });
  return debounced.asReadonly();
}

export function throttledSignal<T>(sourceSignal: Signal<T>, intervalMs: number = 300): Signal<T> {
  const throttled = signal<T>(untracked(() => sourceSignal()));
  let lastExecuted = 0;
  effect((onCleanup) => {
    const value = sourceSignal();
    const now = Date.now();
    const remaining = intervalMs - (now - lastExecuted);
    if (remaining <= 0) {
      lastExecuted = now;
      throttled.set(value);
    } else {
      const timer = setTimeout(() => {
        lastExecuted = Date.now();
        throttled.set(value);
      }, remaining);
      onCleanup(() => clearTimeout(timer));
    }
  });
  return throttled.asReadonly();
}
