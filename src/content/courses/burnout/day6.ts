import type { Day } from "../../types";
import { BURNOUT_LINKS as L } from "./links";

export const day6: Day = {
  day: 6,
  tabTitle: "Over the holidays",
  title: "Protecting your energy over the holidays",
  author: "Prosper Health",
  reviewedBy: "Prosper Clinical Team",
  readingMinutes: 4,
  hero: "/img/reading-selfcare.webp",
  blocks: [
    {
      type: "summary",
      text: "Welcome back to the course. This time of year can bring extra social, sensory and travel demands, whether or not you celebrate any holidays. Planning ahead, even a little, can help you protect your energy.",
      plan: "Today, we'll look at how to set a limit before a big event, and plan time to recover after.",
    },
    {
      type: "formList",
      title: "My plan for a big event",
      optionalText:
        "Fill in what you can. This stays on your device — write as much or as little as you like.",
      layout: "stacked",
      takeaway: "Progress, not perfection. Try one thing and see how it goes.",
      rows: [
        {
          id: "coming-up",
          prompt: "Something coming up",
          icon: "target",
          example: "A holiday dinner at my aunt's.",
        },
        {
          id: "drain",
          prompt: "What might drain me",
          icon: "battery",
          example: "Lots of noise, and hours of small talk.",
        },
        {
          id: "limit",
          prompt: "One limit I'll set for myself",
          icon: "shield",
          example: "I'll leave by 8pm. I'll take a 10-minute break somewhere quiet.",
        },
        {
          id: "ask",
          prompt: "One thing I could ask for",
          icon: "speech",
          example: "A heads-up on the plan. A quiet room I can use.",
        },
        {
          id: "recover",
          prompt: "How I'll recover afterward",
          icon: "heart",
          example: "A slow morning with no plans the next day.",
        },
      ],
    },
    {
      type: "checklist",
      title: "Your turn",
      optionalText:
        "Think about something coming up in the next few weeks. What might make it more manageable?",
      options: [
        { id: "leave", label: "Leaving early" },
        { id: "breaks", label: "Taking breaks alone" },
        { id: "skip", label: "Skipping it, or part of it" },
        { id: "ask", label: "Asking for something I need" },
        { id: "other", label: "Something else", freeText: true },
      ],
      followUps: [
        {
          optionId: "leave",
          body: "Deciding on a time ahead can make leaving easier in the moment. It can also help to mention it when you arrive, so it's not a surprise, like: “I'm so glad to be here! Just so you know, I'll head out around 8.”",
        },
        {
          optionId: "breaks",
          body: "Taking breaks can help reduce the demands of an event. Before you go, it may help to identify a place you could step away to if you need a break, like a quiet room or a space outside.",
        },
        {
          optionId: "skip",
          body: "It's OK to say no, or to go for just part of it. A short, kind no is enough, like: “I won't make it this year, but I'd love to catch up in January.”",
        },
        {
          optionId: "ask",
          body: "Asking ahead can make a big difference, like asking for a heads-up on the plan, or a quiet room you can use. If you'd like help putting your ask into words, the DEAR MAN skill can help:",
          link: {
            label: "DEAR MAN: how to ask for what you need",
            category: "Article",
            time: "13 min read",
            url: L.dearMan,
            thumb: "/img/reading-dearman.png",
          },
        },
        {
          optionId: "other",
          body: "Thanks for telling us. If you'd like, note what might help in a few words. We can't give personal advice here, but it helps us improve the course.",
        },
      ],
    },
    { type: "relevance" },
    {
      type: "additionalReading",
      items: [
        {
          category: "Article",
          title: "How to set boundaries as an autistic adult",
          description:
            "Setting limits with other people can be hard, especially this time of year. This covers how to set boundaries that stick.",
          time: "12 min read",
          url: L.boundaries,
          thumb: "/img/reading-boundaries.webp",
        },
        {
          category: "Article",
          title: "DEAR MAN: how to ask for what you need",
          description:
            "A step-by-step DBT skill for asking for something clearly and kindly, useful for the ask you noted above.",
          time: "13 min read",
          url: L.dearMan,
          thumb: "/img/reading-dearman.png",
        },
      ],
    },
  ],
};
