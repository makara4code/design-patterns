/**
 * Module Pattern — uses closures to encapsulate private state.
 *
 * `createCounterModule` hides `_count` inside a closure so the only way to
 * interact with it is through the returned public API.
 *
 * `createNaiveCounter` exposes `count` directly on the returned object,
 * making it trivially easy to mutate from the outside.
 */

// ---------------------------------------------------------------------------
// Encapsulated counter (Module Pattern)
// ---------------------------------------------------------------------------

export interface CounterModule {
  increment: () => number;
  decrement: () => number;
  getCount: () => number;
  reset: () => number;
}

export function createCounterModule(): CounterModule {
  // Private — only accessible through the returned methods
  let _count = 0;

  return {
    increment() {
      _count += 1;
      return _count;
    },
    decrement() {
      _count -= 1;
      return _count;
    },
    getCount() {
      return _count;
    },
    reset() {
      _count = 0;
      return _count;
    },
  };
}

// ---------------------------------------------------------------------------
// Naive counter (no encapsulation)
// ---------------------------------------------------------------------------

export interface NaiveCounter {
  count: number;
  increment: () => number;
  decrement: () => number;
  reset: () => number;
}

export function createNaiveCounter(): NaiveCounter {
  const counter: NaiveCounter = {
    count: 0,
    increment() {
      counter.count += 1;
      return counter.count;
    },
    decrement() {
      counter.count -= 1;
      return counter.count;
    },
    reset() {
      counter.count = 0;
      return counter.count;
    },
  };

  return counter;
}
