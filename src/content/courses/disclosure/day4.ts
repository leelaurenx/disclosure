import type { Day } from "../../types";
import { BLOG } from "./links";

export const day4: Day = {
  day: 4,
  tabTitle: "What to say",
  title: "What to say",
  author: "Prosper Health",
  reviewedBy: "Prosper Clinical Team",
  readingMinutes: 2,
  hero: "/img/hero-d4.webp",
  blocks: [
    {
      type: "summary",
      text: "Welcome back to the course. There's no right or wrong way to tell someone about your diagnosis. You can talk in person, send a text or letter, or share an article or social media post. Many people find writing easier, since you can pick your words and take your time.",
      plan: "Today, we'll share a simple 3-part script you can fill in for anyone you want to tell. Take your time. You don't have to send it.",
    },
    {
      type: "formList",
      title: "Write your own 3-part message",
      optionalText: "Fill in the blanks for the person you have in mind.",
      layout: "stacked",
      rows: [
        {
          id: "who",
          prompt: "Who are you telling?",
          icon: "user",
          placeholder: "e.g. my sister, my manager, a close friend…",
        },
        {
          id: "what",
          prompt: "1. What happened: “I wanted to tell you that I ___.”",
          example: "Example: …was recently diagnosed with autism.",
          icon: "pencil",
          placeholder: "I wanted to tell you that I…",
        },
        {
          id: "means",
          prompt: "2. What it means to you: “For me, it explains ___.”",
          example:
            "Example (to a parent): …a lot about how I experienced school and growing up.",
          icon: "heart",
          placeholder: "For me, it explains…",
        },
        {
          id: "like",
          prompt: "3. What you'd like from them, if anything: “It would help me if you ___.”",
          example:
            "Example (to a partner): …talked with me about how we plan our weekends. Or, if you don't need anything: “I'm not asking you to do anything differently. I just wanted you to know.”",
          icon: "speech",
          placeholder: "It would help me if you…",
        },
        {
          id: "private",
          prompt: "4. Is there anything I want this person to keep private?",
          example:
            "Example: I'm comfortable sharing this with you, but I'd prefer that you not tell other people.",
          icon: "lock",
          placeholder: "I'd prefer that you…",
        },
      ],
    },
    {
      type: "tip",
      title: "Nice work",
      text: "Writing it down is a big step, whether or not you send it. You can screenshot this, copy it onto paper, or come back and edit it any time.",
    },
    { type: "relevance" },
    {
      type: "additionalReading",
      items: [
        {
          category: "Article",
          title: "What is autism spectrum disorder?",
          description:
            "A good place to start if you want something to share with friends or family about what autism means.",
          time: "13 min read",
          url: BLOG.whatIsAutism,
          thumb: "/img/reading-asd.webp",
        },
        {
          category: "Article",
          title: "DEAR MAN: how to ask for what you need",
          description:
            "A DBT skill for asking for what you need and saying no, useful when a conversation feels hard.",
          time: "12 min read",
          url: BLOG.dearMan,
          thumb: "/img/reading-dearman.png",
        },
      ],
    },
  ],
};
