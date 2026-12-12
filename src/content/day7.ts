import type { Day } from "./types";
import { BLOG, EXTERNAL, PROSPER } from "./links";

export const day7: Day = {
  day: 7,
  tabTitle: "If it's hard",
  title: "If it doesn't go well, and where to find support",
  author: "Prosper Health",
  reviewedBy: "Prosper Clinical Team",
  readingMinutes: 2,
  hero: "/img/hero-d7.webp",
  blocks: [
    {
      type: "summary",
      text: "Welcome to the last day of the course. Today, we'll cover what to do if a conversation doesn't go well, and how to take care of yourself afterward. People respond to disclosure in different ways. Some may need time to learn more about autism, while others may continue to misunderstand or dismiss your experiences. You don't have to change someone's mind or continue a conversation that isn't helpful to you.",
    },
    {
      type: "numberedList",
      title: "If it doesn't go well",
      items: [
        {
          heading: "Give yourself time",
          text: "you don't have to respond to someone's reaction or decide what to do next right away.",
        },
        {
          heading: "You don't have to debate it",
          text: "“I'm not going to debate my diagnosis. I'll share more when you're ready to listen.”",
        },
        {
          heading: "Step back if you need to",
          text: "it's OK to take a break from the topic, or from them, for a while.",
        },
        {
          heading: "Rest afterward",
          text: "these talks take energy, even when they go well.",
        },
        {
          heading: "Seek support",
          text: "if someone's reaction leaves you feeling distressed, unsafe, or concerned about your circumstances, consider reaching out to someone you trust or a professional who can help.",
        },
      ],
      takeaway: "Someone's reaction doesn't change what your diagnosis means.",
    },
    { type: "relevance" },
    {
      type: "tip",
      title: "Thank you",
      text: "Thank you for being part of our beta test of this course, and for reading all week. This afternoon, we'll send a quick check-in to see how the course went for you.\n\nIf you want to continue the learning, you can sign up below for a live course from Prosper clinicians to learn more about disclosure.",
    },
    {
      type: "featuredSession",
      eyebrow: "Live group session",
      title: "Diagnosis Disclosure Education Session",
      body: "You don't have to figure this out alone. Join Prosper's live Diagnosis Disclosure Education Session, a group session on exactly this topic:",
      dateNote: "Mon 1/4 at 8pm ET or Wed 1/6 at 6pm ET.",
      cta: {
        label: "Sign up",
        url: "https://www.prosperhealth.io/education-groups",
      },
    },
    {
      type: "resourceList",
      title: "Where to find support",
      optionalText: "A few more resources, whenever you want them.",
      links: [
        {
          label: "Joining a support group: tips from autistic adults (OAR)",
          url: EXTERNAL.oarJoiningSupportGroups,
        },
        {
          label: "Prosper's Discord community, meet other Prosper clients",
          note: "Open invite to the Prosper community.",
          url: EXTERNAL.discord,
          thumb: "/img/discord.svg",
        },
        {
          label: "Therapy with a Prosper therapist who understands autism",
          note: "See therapists and book a first session.",
          url: PROSPER.scheduleTherapy,
          thumb: "/img/therapy.svg",
        },
      ],
    },
    {
      type: "additionalReading",
      items: [
        {
          category: "Article",
          title: "How to set boundaries as an autistic adult",
          description:
            "A guide to boundary-setting as self-advocacy, lowering stress, preventing burnout, and keeping a sense of control.",
          time: "12 min read",
          url: BLOG.boundaries,
          thumb: "/img/reading-boundaries.webp",
        },
        {
          category: "Article",
          title: "Autistic burnout recovery: a realistic, honest guide",
          description:
            "Why these conversations take so much energy, and how to actually rest and recover afterward.",
          time: "13 min read",
          url: BLOG.burnoutRecovery,
          thumb: "/img/reading-burnout.webp",
        },
      ],
    },
  ],
};
