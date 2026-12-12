import * as React from "react";
import { ArrowLeft, Check, ChevronRight, Copy } from "lucide-react";
import type { Block } from "../../content/types";
import { cn } from "../../lib/cn";
import { Button } from "../../ds/Button";
import { SectionCard, SectionHeading, TakeawayStrip } from "./primitives";

// Copy text to the clipboard, entirely client-side. Prefers the async
// Clipboard API and falls back to a hidden textarea + execCommand for
// older/insecure contexts. Returns whether the copy succeeded.
async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the legacy path below.
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    ta.style.pointerEvents = "none";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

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
  const [copied, setCopied] = React.useState<number | null>(null);
  const contact = active !== null ? block.contacts[active] : null;

  const copyTimer = React.useRef<ReturnType<typeof setTimeout>>();
  React.useEffect(() => () => clearTimeout(copyTimer.current), []);

  const handleCopy = async (text: string, i: number) => {
    const ok = await copyToClipboard(text);
    if (!ok) return; // Copy unavailable; nothing ever leaves the page.
    setCopied(i);
    clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(null), 1500);
  };

  // Reset any "copied" state when switching conversations.
  React.useEffect(() => setCopied(null), [active]);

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
                <div key={i} className="flex max-w-[88%] items-end gap-1.5">
                  <Button
                    variant="tertiary"
                    size="sm"
                    iconOnly
                    onClick={() => handleCopy(reply, i)}
                    aria-label={copied === i ? "Copied" : "Copy message"}
                    className="shrink-0 self-end"
                  >
                    {copied === i ? (
                      <Check className="size-4" />
                    ) : (
                      <Copy className="size-4" />
                    )}
                  </Button>
                  <div className="rounded-2xl rounded-br-sm bg-royal px-3.5 py-2 text-[15px] leading-snug text-white">
                    {reply}
                  </div>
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
