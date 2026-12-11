import type { Day } from "../../types";
import { BURNOUT_LINKS as L } from "./links";

export const day1: Day = {
  day: 1,
  tabTitle: "What it is",
  title: "What autistic burnout is (and isn't)",
  author: "Prosper Health",
  reviewedBy: "Prosper Clinical Team",
  readingMinutes: 3,
  hero: "/img/reading-what-burnout.jpg",
  blocks: [
    {
      type: "summary",
      text: "Welcome to Prosper's 7-day course about autistic burnout. This course will help you understand burnout, explore what drains your energy, and consider what helps you recover. Each day, we'll share some information and an optional question. Based on your answers, we may share additional resources.",
      plan: "Today, we'll break down what autistic burnout is and isn't.",
    },
    {
      type: "gooeyBlobs",
      title: "What is autistic burnout?",
      optionalText:
        "Burnout can build when life's demands outweigh your energy and support for a long time. It isn't laziness, and it isn't a character flaw. Explore six signs of autistic burnout below, and reflect on what you relate to the most.",
      items: [
        { text: "Feeling exhausted, even after rest" },
        { text: "Everyday things take much more effort" },
        { text: "Sounds, lights or crowds bother you more than usual" },
        { text: "Needing more time alone" },
        { text: "Shutting down, or having more meltdowns" },
        { text: "Trouble finding words or thinking clearly" },
      ],
      takeaway:
        "Recovery may involve reducing demands, increasing support, and finding opportunities for rest and recovery.",
    },
    {
      type: "checklist",
      title: "Your turn",
      optionalText:
        "Which of these, if any, have you noticed in yourself lately? Select any that apply and we'll share an optional resource that may help.",
      options: [
        { id: "tired", label: "Tired no matter how much I rest" },
        { id: "effort", label: "Things that used to be easy feel hard" },
        { id: "senses", label: "Less tolerance for noise, light or people" },
        { id: "shutdown", label: "Shutting down or pulling away" },
        { id: "none", label: "None of these" },
      ],
      followUps: [
        {
          optionId: "tired",
          body: "That's one of the most common signs of burnout. Rest helps, but it often isn't enough on its own while the demands that wore you down are still there. Day 4 will cover how to take something off your plate. In the meantime, this article explains why not all rest feels restoring.",
          coversDay: 4,
          link: {
            label: "Managing stress: strategies for autistic adults",
            category: "Article",
            time: "Section: 2 min read",
            note: 'See the "Rest and nervous system regulation" section.',
            url: L.managingStress,
            thumb: "/img/reading-managing-stress.webp",
          },
        },
        {
          optionId: "effort",
          body: "You're not alone in that. In burnout, things like starting tasks, planning, or switching between tasks can take much more effort than they used to. This article shares tools that can make everyday tasks a little easier.",
          link: {
            label: "Executive functioning in autism",
            category: "Article",
            time: "12 min read",
            url: L.executiveFunction,
            thumb: "/img/reading-executive.webp",
          },
        },
        {
          optionId: "senses",
          body: "That makes sense. When your energy is low, your senses can get overwhelmed more easily, so things you used to handle may feel like too much. Day 5 will cover small sensory resets. If you'd like to learn more about why this happens:",
          coversDay: 5,
          link: {
            label: "Why do I get overstimulated so easily?",
            category: "Article",
            time: "Section: 2 min read",
            note: 'Has a "Chronic stress and burnout" section.',
            url: L.overstimulated,
            thumb: "/img/reading-overstimulated.png",
          },
        },
        {
          optionId: "shutdown",
          body: "Shutting down or pulling away is a common way the body protects itself when it's overloaded. It isn't a choice or a flaw, and it often eases as demands go down. If you'd like to learn more about shutdowns, this article may help:",
          link: {
            label: "Dorsal vagal shutdown: when your nervous system goes offline",
            category: "Article",
            time: "11 min read",
            url: L.dorsalVagal,
            thumb: "/img/reading-dorsalvagal.webp",
          },
        },
        {
          optionId: "none",
          body: "That's good to hear! Burnout looks different for everyone, and knowing the signs can help you notice them early. Tomorrow, we'll look at early warning signs.",
        },
      ],
    },
    { type: "relevance" },
    {
      type: "additionalReading",
      items: [
        {
          category: "Article",
          title: "What is autistic burnout?",
          description:
            "The signs and causes of autistic burnout, and how recovery works. A good overview if today's topic felt relevant.",
          time: "14 min read",
          url: L.whatIsBurnout,
          thumb: "/img/reading-what-burnout.jpg",
        },
        {
          category: "Article",
          title: "Autistic burnout recovery",
          description:
            "What recovery can look like, how long it can take, and the stages many people move through along the way.",
          time: "13 min read",
          url: L.burnoutRecovery,
          thumb: "/img/reading-burnoutrecovery.webp",
        },
      ],
    },
  ],
};
