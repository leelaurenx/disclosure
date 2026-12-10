import type { Day } from "./types";
import { BLOG } from "./links";

export const day2: Day = {
  day: 2,
  tabTitle: "Is it worth it?",
  title: "Is telling worth it for you?",
  author: "Prosper Health",
  reviewedBy: "Prosper Clinical Team",
  readingMinutes: 3,
  hero: "/img/hero-d2.webp",
  blocks: [
    {
      type: "summary",
      text: "Welcome back to Prosper's course about disclosing autism. Telling people about your diagnosis can bring a lot of good, but it may not be right for everyone. There's no right answer — you can tell everyone, some people and not others, or nobody at all.",
    },
    {
      type: "paragraph",
      text: "Today, we'll weigh the pros and cons of telling, so you can decide what feels right for you.",
    },
    {
      type: "formList",
      title: "Is telling right for you?",
      optionalText:
        "Questions to ask yourself. There are no wrong answers — jot down whatever comes to mind.",
      rows: [
        { id: "q1", prompt: "What do I hope to get from telling?", icon: "target" },
        {
          id: "q2",
          prompt: "How do I think this person will react?",
          icon: "users",
        },
        { id: "q3", prompt: "How much do I want to share?", icon: "share" },
        {
          id: "q4",
          prompt: "Do I have the energy for this right now?",
          icon: "battery",
        },
        {
          id: "q5",
          prompt: "Am I telling because I want to, or because I feel pressured to?",
          icon: "scale",
        },
        {
          id: "q6",
          prompt:
            "Are there any risks or consequences I need to consider before sharing?",
          icon: "shield",
        },
        {
          id: "q7",
          prompt:
            "Am I comfortable with the possibility that this person might share my diagnosis with someone else?",
          icon: "lock",
        },
      ],
    },
    {
      type: "paragraph",
      text: "There's no wrong answer. You can tell some people and not others, and you can always decide later.",
    },
    {
      type: "checklist",
      title: "Your turn",
      optionalText:
        "Think of one person you might tell. What do you most want from telling them?",
      options: [
        { id: "understood", label: "To be understood" },
        { id: "change", label: "A specific change" },
        { id: "support", label: "Support" },
        { id: "know", label: "I want them to know this about me" },
        { id: "unsure", label: "Not sure yet", freeText: true },
      ],
      followUps: [
        {
          optionId: "understood",
          body: "That makes sense, especially if you've spent years masking. It can help to share a moment that makes more sense to you now, like “that's why big parties always wiped me out.”",
          link: {
            label: "Unmasking as an autistic adult",
            category: "Article",
            time: "13 min read",
            url: BLOG.unmasking,
            thumb: "/img/reading-unmasking.png",
          },
        },
        {
          optionId: "change",
          body: "A clear ask makes it easier for both of you. Try naming one change, like “please text before you call.” Day 3 will cover how to put a need into words.",
          coversDay: 3,
          link: {
            label: "Autism and relationships",
            category: "Article",
            time: "20 min read",
            note: "More on talking about your needs with the people closest to you.",
            url: BLOG.relationships,
            thumb: "/img/reading-relationships.webp",
          },
        },
        {
          optionId: "support",
          body: "It helps to have people in your corner. Many people start with whoever feels safest. Other autistic adults can be a great support too — you can meet other Prosper clients in our Discord community, which has channels for special interests, your area and more.",
          link: {
            label: "Prosper Health Discord",
            note: "Invite available from your client portal.",
            comingSoon: true,
          },
        },
        {
          optionId: "know",
          body: "That's a good reason on its own. You don't need anything from them, and you can say so: “I'm not asking you to do anything differently. I just wanted you to know.” We'll talk more about how to put the rest into words on Day 4.",
          coversDay: 4,
        },
        {
          optionId: "unsure",
          body: "That's OK. You don't have to decide today. Waiting is a good choice if you're still making sense of your diagnosis, and the rest of this course may help you figure out what you want.",
        },
      ],
    },
    {
      type: "additionalReading",
      items: [
        {
          category: "Article",
          title: "Autism and relationships",
          description:
            "How autism shapes love, family and friendship — and how to talk about your needs with the people closest to you.",
          time: "20 min read",
          url: BLOG.relationships,
          thumb: "/img/reading-relationships.webp",
        },
        {
          category: "Article",
          title: "Unmasking as an autistic adult",
          description:
            "What unmasking is, why it matters, and how to start living more authentically at a pace that feels safe.",
          time: "13 min read",
          url: BLOG.unmasking,
          thumb: "/img/reading-unmasking.png",
        },
      ],
    },
    {
      type: "sources",
      items: [
        "Pros and cons, tips, and questions-to-consider slides — Prosper Disclosure deck",
        "Telling family and friends about your autism diagnosis (“Decide who to tell, and why”) — Prosper blog",
      ],
    },
  ],
};
