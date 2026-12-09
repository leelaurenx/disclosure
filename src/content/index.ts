import type { Day } from "./types";
import { day1 } from "./day1";
import { day2 } from "./day2";
import { day3 } from "./day3";
import { day4 } from "./day4";
import { day5 } from "./day5";
import { day6 } from "./day6";
import { day7 } from "./day7";

// Course map (all 7 days). Titles and dates come from the PRD course map.
export type DayMeta = {
  day: number;
  dateLabel: string;
  title: string;
  tabTitle: string;
};

export const courseMeta: DayMeta[] = [
  { day: 1, dateLabel: "Mon · Dec 14", title: "Common worries about telling people", tabTitle: "Common worries" },
  { day: 2, dateLabel: "Tue · Dec 15", title: "Is telling worth it for you?", tabTitle: "Is it worth it?" },
  { day: 3, dateLabel: "Wed · Dec 16", title: "How to explain your autism", tabTitle: "Explaining autism" },
  { day: 4, dateLabel: "Thu · Dec 17", title: "What to say", tabTitle: "What to say" },
  { day: 5, dateLabel: "Fri · Dec 18", title: "Handling common reactions", tabTitle: "Common reactions" },
  { day: 6, dateLabel: "Sat · Dec 19", title: "Telling people at work", tabTitle: "At work" },
  { day: 7, dateLabel: "Sun · Dec 20", title: "If it doesn't go well, and where to find support", tabTitle: "If it's hard" },
];

export const TOTAL_DAYS = courseMeta.length;

// Full article content, keyed by day. Days still being authored fall back to a
// placeholder in the UI.
export const days: Record<number, Day> = {
  1: day1,
  2: day2,
  3: day3,
  4: day4,
  5: day5,
  6: day6,
  7: day7,
};

export function getDay(day: number): Day | undefined {
  return days[day];
}

export function getMeta(day: number): DayMeta | undefined {
  return courseMeta.find((m) => m.day === day);
}
