import type { Day } from "../../types";
import { BURNOUT_LINKS as L } from "./links";

export const day5: Day = {
  day: 5,
  tabTitle: "Recovery",
  title: "Recovery that recharges",
  author: "Prosper Health",
  reviewedBy: "Prosper Clinical Team",
  readingMinutes: 4,
  hero: "/img/reading-mindfulness.webp",
  blocks: [
    {
      type: "summary",
      text: "Welcome back to the course. Different people find different experiences restorative. What helps you recover may also depend on the kinds of demands you've experienced.",
      plan: "Today, we'll look at 6 kinds of recovery, so you can find what helps you most.",
    },
    {
      type: "numberedList",
      title: "What recharges me?",
      optionalText: "Different activities restore different parts of you.",
      items: [
        { heading: "Physical", text: "Sleep, stretching, a short walk." },
        { heading: "Sensory", text: "Dim lights, headphones, comfortable clothes." },
        {
          heading: "Mental",
          text: "A break from planning or decision-making, or a familiar activity.",
        },
        {
          heading: "Emotional",
          text: "Venting to someone you trust, laughing at funny videos.",
        },
        { heading: "Social", text: "Texting a friend, an online community." },
        {
          heading: "Interests",
          text: "Time with a special interest, or a favorite toy or hobby.",
        },
      ],
      takeaway: "Notice what actually leaves you feeling better afterward.",
    },
    {
      type: "formList",
      title: "Make it yours",
      optionalText: "This stays on your device.",
      layout: "stacked",
      rows: [
        {
          id: "more-of",
          prompt: "The kind of recovery I'd like more of",
          icon: "battery",
          placeholder: "e.g. more quiet time with my interests",
        },
      ],
    },
    {
      type: "checklist",
      title: "Your turn",
      optionalText:
        "Which kind of recovery would you like more of right now? Pick the one that fits best and we'll share an idea to try this weekend.",
      options: [
        { id: "physical", label: "Physical" },
        { id: "sensory", label: "Sensory" },
        { id: "mental", label: "Mental" },
        { id: "emotional", label: "Emotional" },
        { id: "social", label: "Social" },
        { id: "interests", label: "Time for my interests" },
      ],
      followUps: [
        {
          optionId: "physical",
          body: "Rest for your body can be as simple as an early night, a short walk or a few minutes of stretching. If this sounds helpful, think about when you could make time for it this weekend, even if it's just a few minutes. This article has more ways to calm your body and nervous system:",
          link: {
            label: "How to regulate your nervous system",
            category: "Article",
            time: "12 min read",
            url: L.regulateNervousSystem,
            thumb: "/img/reading-nervoussystem.webp",
          },
        },
        {
          optionId: "sensory",
          body: "Small sensory resets can go a long way, like dimming the lights, putting on headphones or changing into comfortable clothes. If this sounds helpful, think about when you could make time for it this weekend. This guide shows how stimming can help reset you:",
          link: {
            label: "Autism and stimming",
            category: "Article",
            time: "11 min read",
            url: L.stimming,
            thumb: "/img/reading-stimming.webp",
          },
        },
        {
          optionId: "mental",
          body: "Giving your mind a break can look like stepping away from planning or decision-making, or doing a familiar activity. If this sounds helpful, think about when you could make time for it this weekend. This article shares mindfulness ideas that work for many autistic adults:",
          link: {
            label: "Mindfulness for autistic adults",
            category: "Article",
            time: "12 min read",
            url: L.mindfulness,
            thumb: "/img/reading-mindfulness.webp",
          },
        },
        {
          optionId: "emotional",
          body: "Emotional recovery can look like venting to someone you trust, journaling or watching something that makes you laugh. If this sounds helpful, think about when you could make time for it this weekend. This guide has more self-care ideas for autistic adults:",
          link: {
            label: "Autism and self-care",
            category: "Article",
            time: "12 min read",
            url: L.selfCare,
            thumb: "/img/reading-selfcare.webp",
          },
        },
        {
          optionId: "social",
          body: "The right kind of connection can recharge you, like texting a friend who gets you or chatting with people who share your interests. If this sounds helpful, think about when you could make time for it this weekend. You can meet other Prosper clients in our Discord community, which has channels for special interests, your area and more:",
          link: {
            label: "Prosper Health Discord community",
            category: "Community",
            comingSoon: true,
          },
        },
        {
          optionId: "interests",
          body: "Time with your interests can be one of the best ways to recharge. If this sounds helpful, think about when you could make time for it this weekend. If you'd like to read more about how special interests can support you:",
          link: {
            label: "Special interests and autism",
            category: "Article",
            time: "11 min read",
            url: L.specialInterests,
            thumb: "/img/reading-specialinterests.webp",
          },
        },
      ],
    },
    { type: "relevance" },
  ],
};
