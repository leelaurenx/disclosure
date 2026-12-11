// Content model — mirrors the Figma article template's block set exactly.
// Each day is an ordered list of typed blocks rendered by ArticleRenderer.

export type ResourceLink = {
  label: string;
  url?: string;
  note?: string;
  /** Eyebrow label on the preview card (e.g. "Article"). */
  category?: string;
  /** Reading-time estimate shown on the preview card (e.g. "13 min read"). */
  time?: string;
  /** Thumbnail shown when the link renders as an article-preview card. */
  thumb?: string;
  /**
   * Exact text of a section/heading on the linked page. When set, the link
   * deep-links straight to that passage via a URL text fragment (supported in
   * Chrome/Edge/Safari; other browsers just open the page at the top).
   */
  anchorText?: string;
  /** Resource exists in the real product but has no public URL yet. */
  comingSoon?: boolean;
};

export type QuizOption = {
  id: string;
  label: string;
  freeText?: boolean;
};

export type QuizFollowUp = {
  optionId: string;
  body: string;
  link?: ResourceLink;
  coversDay?: number;
};

/** Icons available for the Form list rows (Figma uses Lucide). */
export type FormIcon =
  | "user"
  | "mask"
  | "utensils"
  | "speech"
  | "pencil"
  | "heart"
  | "target"
  | "users"
  | "share"
  | "battery"
  | "scale"
  | "shield"
  | "lock";

export type Block =
  // The summary card. `plan` is the "Today, we'll…" line shown at the end of
  // the card as the plan for the day.
  | { type: "summary"; text: string; plan?: string }
  | { type: "paragraph"; text: string }
  | { type: "subheader"; text: string }
  | {
      // "Numbered list" card — badges cycle seafoam→clover→grass→lime.
      type: "numberedList";
      title: string;
      optionalText?: string;
      /** Tinted strip at the bottom of the card summing it up. */
      takeaway?: string;
      items: { heading?: string; text: string }[];
    }
  | {
      // "Checklist" card = the interaction. Selecting an option reveals its
      // honeydew follow-up box beneath it.
      type: "checklist";
      title: string;
      optionalText?: string;
      options: QuizOption[];
      followUps: QuizFollowUp[];
      sharedFollowUp?: { body: string; link?: ResourceLink };
    }
  | {
      // "Form list" card — prompt + icon badge + text input per row.
      // layout "inline" (default): prompt | badge | input on one row.
      // layout "stacked": badge + prompt (+ example) above a full-width textarea —
      // used for worksheets that need real space to write.
      type: "formList";
      title: string;
      optionalText?: string;
      /** Tinted strip at the bottom of the card summing it up. */
      takeaway?: string;
      layout?: "inline" | "stacked";
      rows: {
        id: string;
        prompt: string;
        icon: FormIcon;
        placeholder?: string;
        /** Greyed example shown beneath the prompt. */
        example?: string;
      }[];
    }
  | {
      // "Resource list" card — a titled list of outbound resource links/tools
      // (the course "closer" resources). Not article cards.
      type: "resourceList";
      title: string;
      optionalText?: string;
      links: ResourceLink[];
    }
  | {
      // "Fill in the blanks" card — shows sentence frames with the blank filled
      // in as a disabled example field. A topic switcher cycles the examples.
      // Pairs with a following editable formList ("Your turn").
      type: "fillInExample";
      title: string;
      optionalText?: string;
      /** Tinted strip at the bottom of the card summing it up. */
      takeaway?: string;
      /** Sentence lead-ins, e.g. "For me, autism means". */
      frames: string[];
      /** Each example's completions, aligned index-for-index with `frames`. */
      examples: { label: string; values: string[] }[];
    }
  | {
      // "Talking points" card — palomino prompt bubble (left) + seafoam answer
      // bubbles (right).
      type: "talkingPoints";
      title: string;
      optionalText?: string;
      groups: { prompt: string; answers: string[] }[];
    }
  | {
      // "Reactions phone" card — a phone mockup with one contact per reaction.
      // Tapping a contact opens that conversation (their reaction as an incoming
      // message) with the responses shown as suggested replies.
      type: "reactionsPhone";
      title: string;
      optionalText?: string;
      takeaway?: string;
      contacts: { name: string; reaction: string; replies: string[] }[];
    }
  | {
      // "Featured session" card — a stand-out event callout with a sign-up CTA.
      type: "featuredSession";
      eyebrow?: string;
      title: string;
      body: string;
      dateNote?: string;
      cta: { label: string; url: string };
    }
  | {
      // "Gooey blobs" card — the list items rendered as soft, draggable blobs
      // that merge and squash together. Colors are assigned automatically.
      // Exploratory play; positions are not persisted.
      type: "gooeyBlobs";
      title: string;
      optionalText?: string;
      takeaway?: string;
      items: { text: string }[];
    }
  | {
      // "Battery sort" card — drag each item into one of three colour-coded
      // batteries by intensity. Assignment is saved per block.
      type: "batterySort";
      title: string;
      optionalText?: string;
      takeaway?: string;
      items: { id: string; label: string }[];
      buckets: { id: string; label: string; tone: "low" | "mid" | "high" }[];
    }
  | {
      // "Spoon budget" card — spend a fixed number of spoons across the day's
      // activities. Selected activities are saved per block.
      type: "spoonBudget";
      title: string;
      optionalText?: string;
      total: number;
      activities: { id: string; label: string; cost: number }[];
    }
  | {
      // The day's relevance rating, rendered as a numbered step in the sequence.
      type: "relevance";
    }
  | { type: "tip"; title?: string; text: string }
  | {
      type: "additionalReading";
      items: {
        category: string;
        title: string;
        description: string;
        time?: string;
        url?: string;
        thumb?: string;
      }[];
    };

export type Day = {
  day: number;
  tabTitle: string;
  title: string;
  author: string;
  reviewedBy: string;
  readingMinutes: number;
  /** Hero image path (under /public). */
  hero?: string;
  blocks: Block[];
};

/** Course-map entry: the title/date/tab label for a day, independent of its
 * (possibly not-yet-authored) article content. */
export type DayMeta = {
  day: number;
  dateLabel: string;
  title: string;
  tabTitle: string;
};
