import type { Day } from "./types";
import { BLOG, PROSPER } from "./links";

export const day5: Day = {
  day: 5,
  tabTitle: "Common reactions",
  title: "Handling common reactions",
  author: "Prosper Health",
  reviewedBy: "Prosper Clinical Team",
  readingMinutes: 3,
  hero: "/img/hero-d5.webp",
  blocks: [
    {
      type: "summary",
      text: "Welcome back to the course. People often react based on their own perceptions of what autism is, and that can be outdated or shaped by stereotypes. Their reaction doesn't change what your diagnosis means, and you don't have to defend it. Still, it can help to have a response ready.",
      plan: "Today, we'll go over 5 common reactions and what you could say in response.",
    },
    {
      type: "reactionsPhone",
      title: "5 common reactions, and ideas for what you could say",
      optionalText:
        "Tap a contact to see their reaction and a few things you could say back.",
      contacts: [
        {
          name: "Friend",
          reaction: "“You don't seem autistic.”",
          replies: [
            "Autism looks different in adults, and a lot of us learned to hide it.",
            "Autism doesn't have one look. It's more about how I experience the world.",
          ],
        },
        {
          name: "Boss",
          reaction: "“Everyone's a little autistic.”",
          replies: [
            "Many people experience some traits associated with autism, but autism involves a pattern of characteristics that affects daily life.",
            "My assessment looked at that broader pattern, not just whether I have individual autistic traits.",
          ],
        },
        {
          name: "Dad",
          reaction: "“Are you sure? Maybe it's just another mental health issue.”",
          replies: [
            "A licensed psychologist did a full assessment.",
            "I don't need you to agree with my diagnosis, but I'd appreciate you respecting it.",
          ],
        },
        {
          name: "Mom",
          reaction: "“Did I do something wrong?”",
          replies: [
            "No. Autism isn't caused by parenting.",
            "A lot of adults, especially women, were missed as kids because of how autism was understood back then.",
            "I'm not looking for anyone to blame. I just want you to understand me better.",
          ],
        },
        {
          name: "Sister",
          reaction: "“I think I might be autistic too.”",
          replies: [
            "That might be worth looking into. Autism often runs in families.",
            "I'd be happy to talk about that another time. Today, I'd like to focus on what this means for me.",
          ],
        },
      ],
      takeaway:
        "You don't have to defend your diagnosis, answer every question, or continue a conversation that feels uncomfortable.",
    },
    {
      type: "checklist",
      title: "Your turn",
      optionalText: "Which reaction worries you most?",
      options: [
        { id: "seem", label: "“You don't seem autistic”" },
        { id: "everyone", label: "“Everyone's a little autistic”" },
        { id: "sure", label: "“Are you sure it's not something else?”" },
        { id: "wrong", label: "“Did I do something wrong?”" },
        { id: "metoo", label: "“I think I might be autistic too”" },
      ],
      followUps: [
        {
          optionId: "seem",
          body: "That one comes up a lot. Whatever the person's intention, this response can feel dismissive. This article explains masking, and you can share it with others if you want.",
          link: {
            label: "Autism masking",
            category: "Article",
            time: "15 min read",
            url: BLOG.masking,
            thumb: "/img/reading-masking.jpg",
          },
        },
        {
          optionId: "everyone",
          body: "This is usually meant kindly, but it can feel dismissive. This guide explains how autism shows up in adults, and it's easy to share.",
          link: {
            label: "Signs of autism in adults",
            category: "Article",
            time: "25 min read",
            url: BLOG.signs,
            thumb: "/img/reading-signs.jpg",
          },
        },
        {
          optionId: "sure",
          body: "Autism and other mental health conditions often show up together, so people sometimes mix them up. This article explains, for example, how autism and anxiety overlap and how they're different.",
          link: {
            label: "Autism and anxiety",
            category: "Article",
            time: "13 min read",
            url: BLOG.anxiety,
            thumb: "/img/reading-anxiety.jpg",
          },
        },
        {
          optionId: "wrong",
          body: "Some parents worry they caused it or missed it. Parenting doesn't cause autism, and this article on the science of autism may help them understand.",
          link: {
            label: "Is autism genetic?",
            category: "Article",
            time: "12 min read",
            url: BLOG.isGenetic,
            thumb: "/img/reading-genetic.jpg",
          },
        },
        {
          optionId: "metoo",
          body: "Autism often runs in families, so this comes up a lot. If they want to look into it, this article explains how adults get assessed.",
          link: {
            label: "How to get tested for autism as an adult",
            category: "Article",
            time: "15 min read",
            url: BLOG.gettingTested,
            thumb: "/img/reading-tested.jpg",
          },
        },
      ],
      sharedFollowUp: {
        body: "Want to practice? Percy, Prosper's AI assistant, can play the person you're telling and help you plan what to say.",
        link: {
          label: "Practice a future conversation with Percy",
          note: "Opens in your Prosper client portal.",
          url: PROSPER.percyPractice,
          thumb: "/img/percy.png",
        },
      },
    },
    { type: "relevance" },
    {
      type: "additionalReading",
      items: [
        {
          category: "Article",
          title: "Autism masking",
          description:
            "What masking is, why so many autistic adults do it, and what unmasking can look like.",
          time: "15 min read",
          url: BLOG.masking,
          thumb: "/img/reading-masking.jpg",
        },
        {
          category: "Article",
          title: "Unraveling autism misconceptions",
          description:
            "Clears up common myths about autism, an easy one to share if someone in your life wants to learn more.",
          time: "8 min read",
          url: BLOG.misconceptions,
          thumb: "/img/reading-misconceptions.webp",
        },
      ],
    },
  ],
};
