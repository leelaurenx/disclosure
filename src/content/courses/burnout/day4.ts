import type { Day } from "../../types";
import { BURNOUT_LINKS as L } from "./links";

export const day4: Day = {
  day: 4,
  tabTitle: "Off your plate",
  title: "Take one thing off your plate",
  author: "Prosper Health",
  reviewedBy: "Prosper Clinical Team",
  readingMinutes: 3,
  hero: "/img/reading-burnoutrecovery.webp",
  blocks: [
    {
      type: "summary",
      text: "Welcome back to the course. Rest and self-care can be helpful, but recovering from burnout may also require changes to the demands you're facing. This might involve adjusting expectations, changing how something is done, or getting additional support.",
      plan: "Today, we'll look at small ways to lower your demands.",
    },
    {
      type: "numberedList",
      title: "Take one thing off your plate",
      optionalText: "Three ways to lower a demand.",
      items: [
        {
          heading: "Drop it",
          text: "Cancel or postpone something that can wait. For example: “Move coffee with a friend to next month.”",
        },
        {
          heading: "Shrink it",
          text: "Do the “good enough” version. For example: “Buy a premade rotisserie chicken instead of cooking the healthy meal yourself.”",
        },
        {
          heading: "Share it",
          text: "Ask someone for help. For example: “Ask my coworker to arrange desserts for the office holiday party.”",
        },
      ],
      takeaway: "Not every demand is in your control, and that's OK. Start with one that is.",
    },
    {
      type: "formList",
      title: "Make it yours",
      optionalText: "This stays on your device.",
      layout: "stacked",
      rows: [
        {
          id: "one-thing",
          prompt: "One thing I could drop, shrink or share",
          icon: "share",
          placeholder: "e.g. skip the big grocery trip this week",
        },
        {
          id: "good-enough",
          prompt: "My “good enough” version",
          icon: "target",
          placeholder: "e.g. order a few basics for delivery",
        },
      ],
    },
    {
      type: "checklist",
      title: "Your turn",
      optionalText:
        "Is there one thing you could drop, shrink or share this week?",
      options: [
        { id: "yes", label: "Yes — there's one thing", freeText: true },
        { id: "notsure", label: "I'm not sure" },
      ],
      followUps: [
        {
          optionId: "yes",
          body: "Thanks for sharing! Letting something go can feel uncomfortable at first, and that's normal. Notice how it feels to have a little more room this week.",
        },
        {
          optionId: "notsure",
          body: "That's OK. Some weeks, everything feels important. One way to start: pick something you do every day, and think about what the “good enough” version would look like, like a simpler meal or a shorter to-do list.",
        },
      ],
    },
    { type: "relevance" },
    {
      type: "additionalReading",
      items: [
        {
          category: "Article",
          title: "Autistic burnout recovery",
          description:
            "Why reducing demands often comes before self-care in recovery, and what that can look like day to day. See the “Why demand reduction comes before self-care” section.",
          time: "13 min read",
          url: L.burnoutRecovery,
          thumb: "/img/reading-burnoutrecovery.webp",
        },
        {
          category: "Article",
          title: "Autism and self-care",
          description:
            "Practical, autism-friendly self-care ideas for when you have a little energy back to spend on yourself.",
          time: "12 min read",
          url: L.selfCare,
          thumb: "/img/reading-selfcare.webp",
        },
      ],
    },
  ],
};
