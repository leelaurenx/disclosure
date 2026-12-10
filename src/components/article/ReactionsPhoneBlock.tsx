import * as React from "react";
import { ArrowLeft, ChevronRight } from "lucide-react";
import type { Block } from "../../content/types";
import { cn } from "../../lib/cn";
import { SectionCard, SectionHeading, TakeawayStrip } from "./primitives";

const AVATAR_COLORS = [
  "bg-clover",
  "bg-grass",
  "bg-palomino",
  "bg-burnt",
  "bg-seafoam",
];

// Day 5 "common reactions" as a small phone: a message list with one contact
// per reaction. Tapping a contact opens that conversation with their reaction
// as an incoming message and the possible responses shown as suggested replies.
// A back arrow returns to the list.
export function ReactionsPhoneBlock({
  block,
  step,
}: {
  block: Extract<Block, { type: "reactionsPhone" }>;
  step?: string;
}) {
  const [active, setActive] = React.useState<number | null>(null);
  const contact = active !== null ? block.contacts[active] : null;

  return (
    <SectionCard border="sand">
      <SectionHeading
        title={block.title}
        optionalText={block.optionalText}
        step={step}
      />

      <div className="mx-auto w-full max-w-[380px] overflow-hidden rounded-[28px] border-[6px] border-gray-800 bg-white shadow-sm">
        {/* Header bar */}
        <div className="flex items-center gap-2 bg-clover px-4 py-3 text-white">
          {contact ? (
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Back to messages"
              className="flex items-center gap-1 rounded-md p-0.5 text-sm font-medium hover:bg-white/15"
            >
              <ArrowLeft className="size-5" />
            </button>
          ) : (
            <span className="pl-0.5 text-lg">💬</span>
          )}
          <span className="font-semibold">
            {contact ? contact.name : "Messages"}
          </span>
        </div>

        {contact ? (
          <div className="flex min-h-[300px] flex-col gap-3 p-4">
            {/* Their reaction (incoming) */}
            <div className="max-w-[80%] self-start rounded-2xl rounded-bl-sm bg-gray-100 px-3.5 py-2 text-[15px] leading-snug text-black">
              {contact.reaction}
            </div>

            {/* Possible responses, shown as suggested replies (a choice) */}
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12px] text-gray-600">
              A few things you could say
            </p>
            <div className="flex flex-col items-end gap-2">
              {contact.replies.map((reply, i) => (
                <div
                  key={i}
                  className="max-w-[88%] rounded-2xl rounded-br-sm border border-royal/40 bg-white px-3.5 py-2 text-[15px] leading-snug text-royal"
                >
                  {reply}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <ul className="divide-y divide-gray-100">
            {block.contacts.map((c, i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-gray-50"
                >
                  <span
                    className={cn(
                      "flex size-10 shrink-0 items-center justify-center rounded-full text-base font-semibold text-white",
                      AVATAR_COLORS[i % AVATAR_COLORS.length],
                    )}
                  >
                    {c.name.charAt(0)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-black">
                      {c.name}
                    </span>
                    <span className="block truncate text-sm text-gray-700">
                      {c.reaction}
                    </span>
                  </span>
                  <ChevronRight className="size-5 shrink-0 text-gray-400" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {block.takeaway && <TakeawayStrip>{block.takeaway}</TakeawayStrip>}
    </SectionCard>
  );
}
