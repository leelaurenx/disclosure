import type { Day } from "./types";
import { BLOG } from "./links";

export const day3: Day = {
  day: 3,
  tabTitle: "Explaining autism",
  title: "How to explain your autism",
  author: "Prosper Health",
  reviewedBy: "Prosper Clinical Team",
  readingMinutes: 2,
  hero: "/img/hero-d3.webp",
  blocks: [
    {
      type: "summary",
      text: "Welcome back to the course. Autism looks different for everyone, so the diagnosis alone may not tell people much about you. It can help to explain what autism means for you — and you can communicate your needs and preferences without sharing your diagnosis at all.",
    },
    {
      type: "paragraph",
      text: "Today, we'll look at “need statements”: a simple way to name a need and what helps. Here are a few examples.",
    },
    {
      type: "fillInExample",
      title: "Explaining what autism means for you",
      optionalText:
        "A need statement fills in two sentences. Here's how three people filled them in — switch topics to see each one.",
      frames: ["For me, autism means", "It really helps me when"],
      examples: [
        {
          label: "Communication",
          values: [
            "my face doesn't always show what I'm feeling, even when I'm listening closely.",
            "people don't make assumptions based on my facial expressions, and instead ask me what I'm thinking directly.",
          ],
        },
        {
          label: "Routines",
          values: [
            "last-minute changes to plans are really hard.",
            "I get a heads-up as early as possible.",
          ],
        },
        {
          label: "Sensory",
          values: [
            "loud or bright places can overwhelm me quickly.",
            "I can take a break somewhere quiet with the lights dimmed.",
          ],
        },
      ],
    },
    {
      type: "formList",
      title: "Your turn",
      optionalText: "Now finish the same two sentences for yourself.",
      layout: "stacked",
      rows: [
        {
          id: "means",
          prompt: "For me, autism means…",
          icon: "speech",
          placeholder: "For me, autism means…",
        },
        {
          id: "helps",
          prompt: "It really helps me when…",
          icon: "heart",
          placeholder: "It really helps me when…",
        },
      ],
    },
    {
      type: "paragraph",
      text: "You can always share more later. You don't have to share your diagnosis to communicate a need.",
    },
    {
      type: "resourceList",
      title: "Go further",
      optionalText:
        "This worksheet helps you write down your sensory, social and other experiences, and what you wish the people in your life understood about you.",
      links: [
        {
          label: "Understanding-me worksheet (Google Slides)",
          note: "A downloadable version is being prepared.",
          comingSoon: true,
        },
      ],
    },
    {
      type: "additionalReading",
      items: [
        {
          category: "Article",
          title: "What is autism spectrum disorder?",
          description:
            "A plain-language overview of autism you can share with the people you tell.",
          time: "13 min read",
          url: BLOG.whatIsAutism,
          thumb: "/img/reading-asd.webp",
        },
        {
          category: "Article",
          title: "Signs of autism in adults",
          description:
            "A neurodivergent-affirming guide to how autism can show up in adults — helpful for explaining your own experience.",
          time: "25 min read",
          url: BLOG.signs,
          thumb: "/img/reading-signs.jpg",
        },
      ],
    },
    {
      type: "sources",
      items: [
        "Communicating-needs slide — Prosper Disclosure deck (examples reworded to fit the two sentences)",
      ],
    },
  ],
};
