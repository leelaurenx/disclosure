import type { Day } from "../../types";
import { BURNOUT_LINKS as L } from "./links";

export const day3: Day = {
  day: 3,
  tabTitle: "What drains you",
  title: "Contributors to burnout",
  author: "Prosper Health",
  reviewedBy: "Prosper Clinical Team",
  readingMinutes: 4,
  hero: "/img/reading-overstimulated.png",
  blocks: [
    {
      type: "summary",
      text: "Welcome back to the course. Burnout usually builds from many things adding up, not one single cause. And different things use up different kinds of energy, so what wears you out may not be what wears someone else out.",
      plan: "Today, we'll look at some common contributors to burnout, so you can spot which ones are draining you.",
    },
    {
      type: "batterySort",
      title: "What's draining my energy?",
      optionalText:
        "Drag each one into the battery that fits how much it takes out of you right now.",
      items: [
        { id: "masking", label: "Masking" },
        { id: "social", label: "Social plans" },
        { id: "sensory", label: "Noise, lights or crowds" },
        { id: "planning", label: "Planning and keeping track" },
        { id: "work", label: "Work or school" },
        { id: "caring", label: "Caring for others" },
        { id: "recover", label: "Little time to recover" },
        { id: "space", label: "A space that doesn't fit me" },
        { id: "support", label: "Missing support or accommodations" },
        { id: "pressure", label: "Pressure to meet expectations" },
        { id: "limits", label: "Difficulty setting limits" },
        { id: "change", label: "Big life changes" },
      ],
      buckets: [
        { id: "low", label: "Drains a little", tone: "low" },
        { id: "mid", label: "Drains a lot", tone: "mid" },
        { id: "high", label: "Totally exhausting", tone: "high" },
      ],
      takeaway: "Knowing what drains you can help you decide what to change first.",
    },
    {
      type: "spoonBudget",
      title: "How many spoons today?",
      optionalText:
        "“Spoon theory” is a way to picture limited energy: you start the day with a set number of spoons, and everything you do spends some. Tap what's on your day and watch them go.",
      total: 12,
      activities: [
        { id: "ready", label: "Get up & ready", cost: 1 },
        { id: "commute", label: "Commute", cost: 1 },
        { id: "work", label: "A full work/school day", cost: 4 },
        { id: "masking", label: "Masking around people", cost: 2 },
        { id: "social", label: "A social plan", cost: 2 },
        { id: "errands", label: "Errands or chores", cost: 1 },
        { id: "cooking", label: "Cooking a meal", cost: 1 },
        { id: "convo", label: "A hard conversation", cost: 2 },
        { id: "caring", label: "Caring for someone", cost: 2 },
        { id: "change", label: "Unexpected change", cost: 2 },
      ],
    },
    {
      type: "formList",
      title: "Make it yours",
      optionalText: "This stays on your device.",
      layout: "stacked",
      rows: [
        {
          id: "most",
          prompt: "The one that drains me most right now",
          icon: "battery",
          placeholder: "e.g. masking all day at work",
        },
      ],
    },
    {
      type: "checklist",
      title: "Your turn",
      optionalText:
        "Which of these drains you most right now? Select the one that fits best (or a few), and we'll share something that may help.",
      options: [
        { id: "masking", label: "Masking" },
        { id: "social", label: "Social demands" },
        { id: "sensory", label: "Sensory overload" },
        { id: "work", label: "Work or school" },
        { id: "caregiving", label: "Caregiving or home" },
        { id: "limited", label: "Limited support or accommodations" },
        { id: "other", label: "Something else", freeText: true },
      ],
      followUps: [
        {
          optionId: "masking",
          body: "Masking takes a lot of energy, even when you don't notice you're doing it. It can help to identify people or places where you feel safe and comfortable masking less. If you'd like to learn more, this article on unmasking may help:",
          link: {
            label: "Unmasking as an autistic adult",
            category: "Article",
            time: "13 min read",
            url: L.unmasking,
            thumb: "/img/reading-unmasking.png",
          },
        },
        {
          optionId: "social",
          body: "Being around people can use up a lot of energy, even when you enjoy it. It's OK to need time alone afterward, and to plan for it. Day 6 will cover setting limits around plans with others. This article has more on talking about your needs with the people closest to you:",
          coversDay: 6,
          link: {
            label: "Autism and relationships",
            category: "Article",
            time: "14 min read",
            url: L.relationships,
            thumb: "/img/reading-relationships.webp",
          },
        },
        {
          optionId: "sensory",
          body: "Sensory input can drain your energy fast, especially when you can't get away from it. Small changes, like headphones or dimmer lights, can make a difference. Day 5 will cover sensory resets, and this article has more ideas for coping with sensory overload:",
          coversDay: 5,
          link: {
            label: "How to deal with sensory overload in autistic adults",
            category: "Article",
            time: "12 min read",
            url: L.sensoryOverload,
            thumb: "/img/reading-sensoryoverload.webp",
          },
        },
        {
          optionId: "work",
          body: "Work and school can take a lot out of you, especially when the setup doesn't fit how you work best. Accommodations can lower some of those demands. This guide covers common ones and how to ask for them. If it's for school, your school's disability services office can help.",
          link: {
            label: "Autism accommodations at work",
            category: "Article",
            time: "13 min read",
            url: L.accommodations,
            thumb: "/img/reading-accommodations.webp",
          },
        },
        {
          optionId: "caregiving",
          body: "Caring for others and keeping up a home can take a lot of energy, especially when there are limited opportunities to recover. Tomorrow, we'll explore ways to reduce demands and identify where additional support might help. In the meantime, these tools can help with planning and organization:",
          coversDay: 4,
          link: {
            label: "Apps and tools to help autistic adults stay organized",
            category: "Article",
            time: "11 min read",
            url: L.organizedApps,
            thumb: "/img/reading-organized.webp",
          },
        },
        {
          optionId: "limited",
          body: "Managing daily demands can be particularly exhausting when you don't have the support or accommodations you need. Tomorrow, we'll explore ways to adjust demands and identify where additional support might help.",
          coversDay: 4,
        },
        {
          optionId: "other",
          body: "Thanks for telling us. If you'd like, note what's draining you in a few words. We can't give personal advice here, but it helps us understand what to cover.",
        },
      ],
    },
    { type: "relevance" },
    {
      type: "additionalReading",
      items: [
        {
          category: "Article",
          title: "Spoon theory and autism",
          description:
            "Many autistic people use “spoon theory” to describe how much energy different things take. This explains how it works.",
          time: "10 min read",
          url: L.spoonTheory,
          thumb: "/img/reading-spoontheory.png",
        },
        {
          category: "Article",
          title: "Creating a sensory friendly home",
          description:
            "Small changes to your space that can lower everyday sensory demands and leave more energy for the rest of your day.",
          time: "12 min read",
          url: L.sensoryFriendlyHome,
          thumb: "/img/reading-sensoryhome.webp",
        },
      ],
    },
  ],
};
