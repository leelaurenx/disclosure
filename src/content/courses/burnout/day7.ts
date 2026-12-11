import type { Day } from "../../types";
import { BURNOUT_LINKS as L } from "./links";

export const day7: Day = {
  day: 7,
  tabTitle: "Next steps",
  title: "Next steps",
  author: "Prosper Health",
  reviewedBy: "Prosper Clinical Team",
  readingMinutes: 3,
  hero: "/img/reading-nervoussystem.webp",
  blocks: [
    {
      type: "summary",
      text: "Welcome to the last day of the course. Recovery from burnout takes time and looks different for everyone. It may require changes to your environment, expectations, responsibilities, or available support.",
      plan: "Today, we'll look at how to keep going after this week, and where to find more support.",
    },
    {
      type: "formList",
      title: "Keep one change going",
      optionalText: "A short plan to carry forward. This stays on your device.",
      layout: "stacked",
      rows: [
        {
          id: "learned",
          prompt: "One thing I learned about my needs this week",
          icon: "user",
          placeholder: "e.g. socializing drains me faster than I thought",
        },
        {
          id: "keep",
          prompt: "One change I want to keep",
          icon: "target",
          placeholder: "e.g. a quiet hour before bed",
        },
        {
          id: "sign",
          prompt: "My early warning sign",
          icon: "battery",
          placeholder: "e.g. I stop replying to messages",
        },
        {
          id: "when",
          prompt: "When I notice it, I'll…",
          icon: "shield",
          placeholder: "e.g. cancel one thing and rest",
        },
      ],
    },
    {
      type: "numberedList",
      title: "More support may help if…",
      optionalText: "It's worth reaching out if any of these sound familiar.",
      items: [
        {
          text: "You're experiencing persistent exhaustion or changes in your daily functioning.",
        },
        {
          text: "You're feeling hopeless, numb, or experiencing other significant emotional distress.",
        },
        { text: "You're having difficulty meeting your basic needs." },
      ],
      takeaway: "You don't have to figure this out on your own.",
    },
    { type: "relevance" },
    {
      type: "resourceList",
      title: "Where to find more support",
      optionalText:
        "Thank you for being part of this course. A few more resources, for whenever you need them.",
      links: [
        {
          label: "A short guide to easing autistic burnout",
          note: "From the Organization for Autism Research.",
          category: "Guide",
          url: L.oarAntidotes,
        },
        {
          label: "Autistic burnout vs. depression",
          note: "How to tell the difference, and why it matters.",
          category: "Article",
          url: L.burnoutVsDepression,
          thumb: "/img/reading-burnoutdepression.webp",
        },
        {
          label: "Prosper's Discord community",
          note: "Meet other Prosper clients.",
          category: "Community",
          comingSoon: true,
        },
        {
          label: "Therapy with a Prosper therapist who understands autism",
          note: "See therapists and book a first session.",
          category: "Prosper",
          url: L.prosperTherapy,
        },
      ],
    },
  ],
};
