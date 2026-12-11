import type { Day } from "../../types";
import { BURNOUT_LINKS as L } from "./links";

export const day2: Day = {
  day: 2,
  tabTitle: "Warning signs",
  title: "Early warning signs",
  author: "Prosper Health",
  reviewedBy: "Prosper Clinical Team",
  readingMinutes: 3,
  hero: "/img/reading-managing-stress.webp",
  blocks: [
    {
      type: "summary",
      text: "Welcome back to the course. It can be difficult to recognize when demands are becoming too much. Changes in your energy, sensory experiences, emotions, or ability to do everyday things may provide clues that you need more support or recovery time.",
      plan: "Today, we'll look at some common early warning signs.",
    },
    {
      type: "checklist",
      title: "My early warning signs",
      optionalText:
        "Check any that sound like you — these become yours to watch for. It's OK if you're not sure yet.",
      options: [
        { id: "recover", label: "I need longer to recover after plans" },
        { id: "irritable", label: "I'm more irritable or on edge" },
        { id: "senses", label: "Sounds and lights bother me more" },
        { id: "avoid", label: "I avoid things I usually do" },
        { id: "start", label: "It's harder to start tasks" },
        { id: "shutdown", label: "I have more shutdowns or meltdowns" },
        { id: "basics", label: "Meals, sleep or showers start slipping" },
      ],
      followUps: [],
    },
    {
      type: "formList",
      title: "Make it yours",
      optionalText: "Add your own. This stays on your device.",
      layout: "stacked",
      rows: [
        {
          id: "change",
          prompt: "Another change I've noticed",
          icon: "pencil",
          placeholder: "e.g. I stop replying to messages",
        },
        {
          id: "help",
          prompt: "Something that might help when I notice this change",
          icon: "heart",
          placeholder: "e.g. clear my evening and go to bed early",
        },
      ],
    },
    {
      type: "checklist",
      title: "Your turn",
      optionalText:
        "Have you noticed any changes in how you feel or function when demands are becoming too much?",
      options: [
        { id: "yes", label: "Yes — I've noticed some changes", freeText: true },
        { id: "notsure", label: "I'm not sure" },
      ],
      followUps: [
        {
          optionId: "yes",
          body: "Thanks for sharing! You might find it helpful to notice when this happens and consider whether you need more support, fewer demands, or time to recover.",
        },
        {
          optionId: "notsure",
          body: "That's OK. Recognizing these changes can be difficult. You might find it helpful to occasionally reflect on whether everyday activities are requiring more effort than usual, or whether your sensory experiences or energy levels have changed.",
        },
      ],
    },
    { type: "relevance" },
    {
      type: "additionalReading",
      items: [
        {
          category: "Article",
          title: "All about interoception",
          description:
            "How noticing signals from your body can help you catch warning signs early. See the “Masking, burnout, and disconnection from the body” and “Quick daily check-ins and routines” sections.",
          time: "15 min read",
          url: L.interoception,
          thumb: "/img/reading-interoception.png",
        },
        {
          category: "Article",
          title: "What is autistic burnout?",
          description:
            "A fuller picture of the signs and causes of burnout, and how recovery works.",
          time: "14 min read",
          url: L.whatIsBurnout,
          thumb: "/img/reading-what-burnout.jpg",
        },
      ],
    },
  ],
};
