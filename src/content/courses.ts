import type { Day, DayMeta } from "./types";
import { disclosureMeta, disclosureDays } from "./courses/disclosure";
import { burnoutMeta, burnoutDays } from "./courses/burnout";

// A rating scale (used on the Home page as a starting self-rating and again at
// the end-of-course check-in).
export type RatingConfig = {
  heading: string;
  /** Short helper line shown under the heading on the Home page. */
  help?: string;
  count: number;
  lowLabel: string;
  highLabel: string;
};

export type GoalOption = { id: string; label: string };

// Everything that makes one course distinct from another. Pages read this from
// context, so the same components render either course.
export type Course = {
  id: "disclosure" | "burnout";
  /** URL segment, e.g. "/burnout/day/1". */
  slug: string;
  /** Label for the dev-only course switcher in the header. */
  navLabel: string;
  /** localStorage namespace, so answers never bleed across courses. */
  storageKey: string;
  meta: DayMeta[];
  days: Record<number, Day>;
  /** Reassurance line shown under every field a client types into. */
  fieldPrivacyNote: string;
  /** Placeholder for the free-text box revealed under a selected "Your turn" option. */
  freeTextPlaceholder: string;
  home: {
    eyebrow: string;
    title: string;
    intro: string;
    goalHeading: string;
    goalHelp: string;
    goalPlaceholder: string;
    rating: RatingConfig;
    daysHeading: string;
  };
  intro: {
    title: string;
    paragraphs: string[];
    privacy: string;
  };
  checkIn: {
    eyebrow: string;
    title: string;
    intro: string;
    goalHeading: string;
    goalOptions: GoalOption[];
    rating: RatingConfig;
    helpfulnessHeading: string;
    openQuestionsLabel: string;
    openQuestionsPlaceholder: string;
    feedbackHeading: string;
    feedbackSub: string;
  };
};

const PRIVACY =
  "Anything you type in this course stays on this device. It isn't sent to Prosper, and no one at Prosper can see it. When you tap an answer button, we record which option you chose. This helps us understand how people use the course.";

const BURNOUT_PRIVACY =
  "Anything you type in this website stays on your device - it is never sent to Prosper. However, when you tap an answer button, we record which option you chose. This helps us understand how people use the course and what options are most valuable to clients.";

export const disclosureCourse: Course = {
  id: "disclosure",
  slug: "disclosure",
  navLabel: "Disclosure",
  storageKey: "prosper-course/disclosure/v1",
  meta: disclosureMeta,
  days: disclosureDays,
  fieldPrivacyNote: "Only saved on this device. No one at Prosper can see it.",
  freeTextPlaceholder: "Tell us in a few words (optional)",
  home: {
    eyebrow: "A 7-day course",
    title: "Telling people about your diagnosis",
    intro:
      "One short, interactive read a day to help you decide whether, and how, to share your autism diagnosis with family, friends, and at work. Validated content from Prosper's Clinical team.",
    goalHeading: "Set your goal for the week",
    goalHelp:
      "In a few words, for example, “decide whether to tell my parents” or “figure out what to say to my boss.” We'll check in on it at the end.",
    goalPlaceholder: "My goal for this course is…",
    rating: {
      heading:
        "In the last two weeks, how have you felt about your neurodivergent identity?",
      help: "1 is extremely poorly, 7 is extremely good.",
      count: 7,
      lowLabel: "1 · Extremely poorly",
      highLabel: "7 · Extremely good",
    },
    daysHeading: "The 7 days",
  },
  intro: {
    title: "Welcome to the course",
    paragraphs: [
      "Welcome to Prosper's 7-day course about disclosing autism. Thinking about telling people about your diagnosis can feel challenging - and that's normal! This course will help you think through when - and whether - to disclose.",
      "Each day you'll get a short read like this, plus a visual breakdown of the topic. We'll also ask you one optional question. If you answer, you may see resources picked for you.",
    ],
    privacy: PRIVACY,
  },
  checkIn: {
    eyebrow: "End of course",
    title: "A quick check-in",
    intro:
      "Thank you for being part of this course. A few questions to see how it went. Your answers help us improve it.",
    goalHeading: "Since you started the course, have you…",
    goalOptions: [
      { id: "achieved", label: "Achieved my goal" },
      {
        id: "ready",
        label:
          "Got ready to achieve it (decided who to tell, or drafted what to say)",
      },
      { id: "not-telling", label: "Decided not to tell anyone for now" },
      { id: "not-yet", label: "Not achieved it yet" },
    ],
    rating: {
      heading:
        "In the last two weeks, how have you felt about your neurodivergent identity?",
      count: 7,
      lowLabel: "1 · Extremely poorly",
      highLabel: "7 · Extremely good",
    },
    helpfulnessHeading: "How helpful was the course overall?",
    openQuestionsLabel: "Were there any questions about disclosure we didn't answer?",
    openQuestionsPlaceholder: "Optional. We can't give personal advice here.",
    feedbackHeading: "Can we schedule a 30-minute feedback call?",
    feedbackSub: "You'll receive a $25 gift card for your time.",
  },
};

export const burnoutCourse: Course = {
  id: "burnout",
  slug: "burnout",
  navLabel: "Burnout",
  storageKey: "prosper-course/burnout/v1",
  meta: burnoutMeta,
  days: burnoutDays,
  fieldPrivacyNote: "Your answers are private to you and not shared with Prosper.",
  freeTextPlaceholder: "Reflect in a few words (optional)",
  home: {
    eyebrow: "A 7-day course",
    title: "Understanding autistic burnout",
    intro:
      "One short, interactive read a day to help you understand autistic burnout, explore what drains your energy, and find what helps you recover. Validated content from Prosper's Clinical team.",
    goalHeading: "Set your goal for the week",
    goalHelp:
      "In a few words, for example, “stop crashing every weekend” or “figure out what's draining me at work.” We'll check in on it at the end.",
    goalPlaceholder: "My goal for this course is…",
    rating: {
      heading:
        "How confident do you feel in your ability to manage the demands on your energy?",
      help: "1 is not at all confident, 10 is extremely confident.",
      count: 10,
      lowLabel: "1 · Not at all confident",
      highLabel: "10 · Extremely confident",
    },
    daysHeading: "The 7 days",
  },
  intro: {
    title: "Welcome to the course",
    paragraphs: [
      "Welcome to Prosper's 7-day course about autistic burnout. After an autism diagnosis, many people realize they've been running on empty for a long time. This course will help you understand burnout and explore what helps you recover and protect your energy.",
      "Each day you'll get a short piece to read, plus an interactive activity to help you explore the topic. We'll also ask you one optional question. If you answer, you may see resources picked for you.",
    ],
    privacy: BURNOUT_PRIVACY,
  },
  checkIn: {
    eyebrow: "End of course",
    title: "A quick check-in",
    intro:
      "Thank you for being part of this course. A few questions to see how it went. Your answers help us improve it.",
    goalHeading: "Since you joined the course, have you…",
    goalOptions: [
      { id: "achieved", label: "Achieved my goal" },
      {
        id: "change",
        label: "Made a change toward it (e.g. dropped a demand or added recovery time)",
      },
      { id: "plan", label: "Made a plan but haven't started yet" },
      { id: "not-yet", label: "Not achieved my goal yet" },
    ],
    rating: {
      heading:
        "How confident do you feel now in your ability to manage the demands on your energy?",
      count: 10,
      lowLabel: "1 · Not at all confident",
      highLabel: "10 · Extremely confident",
    },
    helpfulnessHeading: "How helpful was the course overall?",
    openQuestionsLabel: "Were there any questions about burnout we didn't answer?",
    openQuestionsPlaceholder: "Optional. We can't give personal advice here.",
    feedbackHeading: "Can we schedule a 30-minute feedback call?",
    feedbackSub: "You'll receive a $25 gift card for your time.",
  },
};

export const COURSES: Course[] = [disclosureCourse, burnoutCourse];

export function courseBySlug(slug: string | undefined): Course | undefined {
  return COURSES.find((c) => c.slug === slug);
}

export function getDay(course: Course, day: number): Day | undefined {
  return course.days[day];
}

export function getMeta(course: Course, day: number): DayMeta | undefined {
  return course.meta.find((m) => m.day === day);
}
