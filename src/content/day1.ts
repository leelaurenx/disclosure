import type { Day } from "./types";

// Exact Prosper Health blog articles referenced in the course content document.
const URLS = {
  diagnosisAsAdult:
    "https://www.prosperhealth.io/blog/unlocking-support-the-importance-of-an-adult-autism-diagnosis",
  autismInWorkplace:
    "https://www.prosperhealth.io/blog/autism-in-the-workplace",
  missedUntilAdulthood:
    "https://www.prosperhealth.io/blog/why-many-adults-receive-a-late-autism-diagnosis-and-what-to-do-next",
  highFunctioning:
    "https://www.prosperhealth.io/blog/understanding-high-functioning-autism-traits-and-misconceptions",
};

export const day1: Day = {
  day: 1,
  tabTitle: "Common worries",
  title: "Common worries about telling people",
  author: "Prosper Health",
  reviewedBy: "Prosper Clinical Team",
  readingMinutes: 3,
  hero: "/img/hero-d1.jpg",
  blocks: [
    {
      type: "summary",
      text: "Today, we'll break down some of the common worries Prosper clients have about disclosing an autism diagnosis.",
    },
    {
      type: "numberedList",
      title: "Common worries",
      optionalText: "Many Prosper clients express these concerns:",
      items: [
        {
          heading: "How family or friends will react",
          text: "“Will they get it, or brush it off?”",
        },
        { heading: "Work or school", text: "“Will I be treated differently?”" },
        {
          heading: "Not feeling “autistic enough”",
          text: "“Imposter feelings are common after a late diagnosis”",
        },
        {
          heading: "Stereotypes",
          text: "“Outdated ideas from TV, school or family”",
        },
      ],
      takeaway:
        "These worries are normal, but you are in control. You get to decide whether, when, and with whom you share your diagnosis.",
    },
    {
      type: "checklist",
      title: "Your turn",
      optionalText:
        "Which worries feel most important for you right now? Select any that apply and we'll share something that may help.",
      options: [
        { id: "family", label: "How family or friends will react" },
        { id: "work", label: "Being treated differently at work or school" },
        { id: "enough", label: "Not feeling “autistic enough”" },
        { id: "stereotypes", label: "Stereotypes about autism" },
        { id: "other", label: "Something else", freeText: true },
      ],
      followUps: [
        {
          optionId: "family",
          body: "You're not alone in that. People's reactions can be influenced by their understanding of autism, their own experiences, and the nature of your relationship with them. Days 4 and 5 will cover what to say and how to handle reactions.",
          coversDay: 4,
          link: {
            label: "Why get an autism diagnosis as an adult",
            category: "Article",
            time: "Section: 1 min read",
            note: "See the “Family and friends not being accepting” section.",
            url: URLS.diagnosisAsAdult,
            anchorText: "Family and friends not being accepting",
            thumb: "/img/reading-diagnosis.webp",
          },
        },
        {
          optionId: "work",
          body: "That's an understandable concern, and it helps to know your rights. You can communicate many of your needs at work without disclosing your diagnosis. If you're requesting formal accommodations, you may need to provide information about your disability and related needs. Day 6 will discuss workplace disclosure in more detail.",
          coversDay: 6,
          link: {
            label: "Autism in the workplace",
            category: "Article",
            time: "Section: 1 min read",
            note: "See the “Legal protections for autistic employees” section.",
            url: URLS.autismInWorkplace,
            anchorText: "Legal protections for autistic employees",
            thumb: "/img/reading-workplace.webp",
          },
        },
        {
          optionId: "enough",
          body: "A lot of people feel this, especially after a late diagnosis. Autism often looks different in adults than the typical stereotypes, and many people learned to hide their traits for years. Your diagnosis came from a full assessment by a licensed psychologist.",
          link: {
            label: "Why autism is often missed until adulthood",
            category: "Article",
            time: "15 min read",
            url: URLS.missedUntilAdulthood,
            thumb: "/img/reading-latediagnosis.jpg",
          },
        },
        {
          optionId: "stereotypes",
          body: "Stereotypes often come from TV and outdated ideas, and they don't decide what autism means for you. This article clears up common myths about how autism looks in adults, and you can share it with others if you want.",
          link: {
            label: "“High-functioning” autism in adults: traits and misconceptions",
            category: "Article",
            time: "12 min read",
            url: URLS.highFunctioning,
            thumb: "/img/reading-highfunctioning.webp",
          },
        },
        {
          optionId: "other",
          body: "Thanks for telling us. We can't give personal advice here.",
        },
      ],
    },
    { type: "relevance" },
    {
      type: "additionalReading",
      items: [
        {
          category: "Article",
          title: "Why get an autism diagnosis as an adult",
          description:
            "Discusses what a diagnosis can offer later in life, and how to handle family and friends who aren't immediately accepting.",
          time: "13 min read",
          url: URLS.diagnosisAsAdult,
          thumb: "/img/reading-diagnosis.webp",
        },
        {
          category: "Article",
          title: "“High-functioning” autism in adults: traits and misconceptions",
          description:
            "Clearing up common myths about how autism shows up in adults - this one is great to share with people you may tell.",
          time: "12 min read",
          url: URLS.highFunctioning,
          thumb: "/img/reading-highfunctioning.webp",
        },
      ],
    },
  ],
};
