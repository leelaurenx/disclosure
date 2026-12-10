import * as React from "react";

// localStorage-backed course state: goal, identity rating, per-block answers,
// per-day relevance rating and completion. Swap for a backend later.

export type CourseState = {
  goal: string;
  identityRating: number | null; // 1-7
  /** block answers keyed by `${day}:${blockId}` */
  answers: Record<string, string>;
  /** daily relevance rating keyed by day number, 1-10 */
  relevance: Record<number, number>;
  /** days the reader marked complete */
  completed: number[];
  /** whether the Day 1 course-intro modal has been dismissed */
  introSeen: boolean;
  /** end-of-course check-in */
  checkIn: {
    goalProgress: string | null;
    identityRating: number | null;
    helpfulness: number | null; // 1-5
    openQuestions: string;
    feedbackCall: "yes" | "no" | null;
  };
};

const STORAGE_KEY = "prosper-disclosure-course/v1";

const EMPTY: CourseState = {
  goal: "",
  identityRating: null,
  answers: {},
  relevance: {},
  completed: [],
  introSeen: false,
  checkIn: {
    goalProgress: null,
    identityRating: null,
    helpfulness: null,
    openQuestions: "",
    feedbackCall: null,
  },
};

function load(): CourseState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    return { ...EMPTY, ...JSON.parse(raw) };
  } catch {
    return EMPTY;
  }
}

type Listener = () => void;
const listeners = new Set<Listener>();
let state: CourseState = load();

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  listeners.forEach((l) => l());
}

export function setCourseState(update: Partial<CourseState>) {
  state = { ...state, ...update };
  persist();
}

export function setAnswer(day: number, blockId: string, value: string) {
  state = { ...state, answers: { ...state.answers, [`${day}:${blockId}`]: value } };
  persist();
}

export function setRelevance(day: number, value: number) {
  state = { ...state, relevance: { ...state.relevance, [day]: value } };
  persist();
}

export function setIntroSeen() {
  if (state.introSeen) return;
  state = { ...state, introSeen: true };
  persist();
}

export function markComplete(day: number) {
  if (state.completed.includes(day)) return;
  state = { ...state, completed: [...state.completed, day].sort((a, b) => a - b) };
  persist();
}

export function setCheckIn(update: Partial<CourseState["checkIn"]>) {
  state = { ...state, checkIn: { ...state.checkIn, ...update } };
  persist();
}

export function resetCourse() {
  state = EMPTY;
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
    () => state,
    () => state,
  );
}
