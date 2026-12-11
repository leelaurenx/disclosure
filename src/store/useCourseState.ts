import * as React from "react";

// localStorage-backed course state: goal, start rating, per-block answers,
// per-day relevance rating and completion. State is namespaced per course (one
// localStorage key each), so answers never bleed between courses. The active
// course is set by CourseProvider via `activateCourse`; every getter/setter
// operates on whichever course is currently active.

export type CourseState = {
  /** block answers keyed by `${day}:${blockId}` */
  answers: Record<string, string>;
  /** daily relevance rating keyed by day number, 1-10 */
  relevance: Record<number, number>;
  /** days the reader marked complete */
  completed: number[];
  /** end-of-course check-in */
  checkIn: {
    goalProgress: string | null;
    startRating: number | null;
    helpfulness: number | null; // 1-5
    openQuestions: string;
    feedbackCall: "yes" | "no" | null;
  };
};

const EMPTY: CourseState = {
  answers: {},
  relevance: {},
  completed: [],
  checkIn: {
    goalProgress: null,
    startRating: null,
    helpfulness: null,
    openQuestions: "",
    feedbackCall: null,
  },
};

function load(key: string): CourseState {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return EMPTY;
    return { ...EMPTY, ...JSON.parse(raw) };
  } catch {
    return EMPTY;
  }
}

type Listener = () => void;
const listeners = new Set<Listener>();

// One state object per course storage key, loaded lazily.
const states: Record<string, CourseState> = {};
let activeKey = "";

function ensure(key: string) {
  if (!(key in states)) states[key] = load(key);
}

/** Point the store at a course's namespace. Called by CourseProvider during
 *  render, before children read state. */
export function activateCourse(key: string) {
  ensure(key);
  activeKey = key;
}

function notify() {
  listeners.forEach((l) => l());
}

function persist() {
  localStorage.setItem(activeKey, JSON.stringify(states[activeKey]));
  notify();
}

export function setCourseState(update: Partial<CourseState>) {
  states[activeKey] = { ...states[activeKey], ...update };
  persist();
}

export function setAnswer(day: number, blockId: string, value: string) {
  const s = states[activeKey];
  states[activeKey] = {
    ...s,
    answers: { ...s.answers, [`${day}:${blockId}`]: value },
  };
  persist();
}

export function setRelevance(day: number, value: number) {
  const s = states[activeKey];
  states[activeKey] = { ...s, relevance: { ...s.relevance, [day]: value } };
  persist();
}

export function markComplete(day: number) {
  const s = states[activeKey];
  if (s.completed.includes(day)) return;
  states[activeKey] = {
    ...s,
    completed: [...s.completed, day].sort((a, b) => a - b),
  };
  persist();
}

export function setCheckIn(update: Partial<CourseState["checkIn"]>) {
  const s = states[activeKey];
  states[activeKey] = { ...s, checkIn: { ...s.checkIn, ...update } };
  persist();
}

export function resetCourse() {
  states[activeKey] = EMPTY;
  persist();
}

/** True if the reader has typed, selected, or rated anything on this day. */
export function dayHasContent(s: CourseState, day: number): boolean {
  const prefix = `${day}:`;
  const hasAnswer = Object.entries(s.answers).some(
    ([k, v]) => k.startsWith(prefix) && v.trim() !== "",
  );
  return hasAnswer || s.relevance[day] != null;
}

export function useCourseState(): CourseState {
  return React.useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => states[activeKey] ?? EMPTY,
    () => states[activeKey] ?? EMPTY,
  );
}
