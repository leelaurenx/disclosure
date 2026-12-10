import type { Day } from "./types";
import { BLOG, EXTERNAL, PROSPER } from "./links";

export const day6: Day = {
  day: 6,
  tabTitle: "At work",
  title: "Telling people at work",
  author: "Prosper Health",
  reviewedBy: "Prosper Clinical Team",
  readingMinutes: 2,
  hero: "/img/hero-d6.webp",
  blocks: [
    {
      type: "summary",
      text: "Welcome back to the course. Telling people at work or school is a separate decision from telling family and friends. It helps to know your goal first — for example, are you hoping for accommodations, or for your team to understand how you work best?",
    },
    {
      type: "paragraph",
      text: "Today, we'll cover who to tell at work, how to tell them, and the rights that protect you.",
    },
    {
      type: "numberedList",
      title: "Telling people at work",
      optionalText: "Five steps to work through.",
      items: [
        {
          heading: "Know your goal",
          text: "Accommodations, understanding, or both.",
        },
        {
          heading: "Choose who to tell",
          text: "Find out who handles accommodation requests in your workplace. This may be HR, a supervisor, or a designated accommodations coordinator.",
        },
        {
          heading: "Put it in writing",
          text: "An email to HR or your supervisor keeps a record.",
        },
        {
          heading: "Decide how much to share",
          text: "You can communicate how you work best without disclosing your diagnosis. If you're requesting formal accommodations, you may need to provide information about your disability and related needs.",
        },
        {
          heading: "Know your rights",
          text: "In the US, the ADA protects qualified employees with disabilities from discrimination in covered workplaces. Employers are generally required to keep disability-related medical information confidential, with limited exceptions.",
        },
      ],
    },
    {
      type: "paragraph",
      text: "At school? Your school's disability services office should handle accommodations.",
    },
    {
      type: "checklist",
      title: "Your turn",
      optionalText: "Are you thinking about telling anyone at work or school?",
      options: [
        { id: "soon", label: "Yes, soon" },
        { id: "later", label: "Maybe later" },
        { id: "no", label: "No" },
        { id: "na", label: "Doesn't apply to me" },
      ],
      followUps: [
        {
          optionId: "soon",
          body: "Good luck! Before deciding what to share, it may help to write down your goal, what information you're comfortable sharing, and one or two things that would help. If it's for school, start with your school's disability services office.",
          link: {
            label: "Autism accommodations at work",
            category: "Article",
            time: "9 min read",
            note: "Common accommodations and how to ask for them.",
            url: BLOG.accommodations,
            thumb: "/img/reading-accommodations.webp",
          },
        },
        {
          optionId: "later",
          body: "That's OK, there's no deadline. In the meantime, it can help to notice what's hardest at work or school, so you know what to ask for later.",
          link: {
            label: "Autism accommodations at work",
            category: "Article",
            time: "9 min read",
            note: "Common accommodations you could ask for when you're ready.",
            url: BLOG.accommodations,
            thumb: "/img/reading-accommodations.webp",
          },
        },
        {
          optionId: "no",
          body: "That's a valid choice, and you can change your mind later. You can still share how you work best — like “I do my best work with written instructions” — without mentioning your diagnosis.",
        },
        {
          optionId: "na",
          body: "Thanks for letting us know! Tomorrow is the last day of the course. We'll cover what to do if a conversation doesn't go well, and where to find support.",
          coversDay: 7,
        },
      ],
    },
    {
      type: "resourceList",
      title: "Three more resources",
      optionalText: "For thinking about work or school.",
      links: [
        {
          label: "Navigating disclosure at work or school (JAN)",
          note: "The Job Accommodation Network's neurodiversity guidance.",
          url: EXTERNAL.janNeurodiversity,
        },
        {
          label: "Advocate for yourself: tips from autistic adults (OAR)",
          url: EXTERNAL.oarAdvocateForYourself,
        },
        {
          label: "Request a letter of accommodation from your Prosper account",
          note: "Opens in your Prosper client portal (available to eligible clients).",
          url: PROSPER.accommodationLetter,
        },
      ],
    },
    {
      type: "additionalReading",
      items: [
        {
          category: "Article",
          title: "Autism in the workplace",
          description:
            "Legal protections for autistic employees, and how to think about disclosure at work.",
          time: "17 min read",
          url: BLOG.autismInWorkplace,
          thumb: "/img/reading-workplace.webp",
        },
        {
          category: "Article",
          title: "Autism accommodations at work: a guide for adults",
          description:
            "Types of accommodations autistic employees can request, and how to ask for them.",
          time: "9 min read",
          url: BLOG.accommodations,
          thumb: "/img/reading-accommodations.webp",
        },
      ],
    },
    {
      type: "sources",
      items: [
        "Workplace slides — Prosper Disclosure deck",
        "Autism in the workplace (“Legal protections”) — Prosper blog",
        "Autism accommodations at work (“Managing disclosure at work”) — Prosper blog",
      ],
    },
  ],
};
