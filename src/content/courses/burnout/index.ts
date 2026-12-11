import type { Day, DayMeta } from "../../types";
import { day1 } from "./day1";
import { day2 } from "./day2";
import { day3 } from "./day3";
import { day4 } from "./day4";
import { day5 } from "./day5";
import { day6 } from "./day6";
import { day7 } from "./day7";

// Burnout course map (all 7 days). Titles and dates come from the PRD course map.
export const burnoutMeta: DayMeta[] = [
  { day: 1, dateLabel: "Mon · Dec 14", title: "What autistic burnout is (and isn't)", tabTitle: "What it is" },
  { day: 2, dateLabel: "Tue · Dec 15", title: "Early warning signs", tabTitle: "Warning signs" },
  { day: 3, dateLabel: "Wed · Dec 16", title: "Contributors to burnout", tabTitle: "What drains you" },
  { day: 4, dateLabel: "Thu · Dec 17", title: "Take one thing off your plate", tabTitle: "Off your plate" },
  { day: 5, dateLabel: "Fri · Dec 18", title: "Recovery that recharges", tabTitle: "Recovery" },
  { day: 6, dateLabel: "Sat · Dec 19", title: "Protecting your energy over the holidays", tabTitle: "Over the holidays" },
  { day: 7, dateLabel: "Sun · Dec 20", title: "Next steps", tabTitle: "Next steps" },
];

export const burnoutDays: Record<number, Day> = {
  1: day1,
  2: day2,
  3: day3,
  4: day4,
  5: day5,
  6: day6,
  7: day7,
};
