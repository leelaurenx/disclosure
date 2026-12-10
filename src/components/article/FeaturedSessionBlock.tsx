import { ArrowUpRight, CalendarDays } from "lucide-react";
import type { Block } from "../../content/types";

// A stand-out event callout (evergreen card) used to feature the live
// Diagnosis Disclosure Education Session above the other Day 7 resources.
export function FeaturedSessionBlock({
  block,
}: {
  block: Extract<Block, { type: "featuredSession" }>;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl bg-evergreen p-6 text-white">
      {block.eyebrow && (
        <p className="flex items-center gap-1.5 text-sm font-semibold uppercase tracking-[0.16px] text-lime">
          <CalendarDays className="size-4" />
          {block.eyebrow}
        </p>
      )}
      <h2 className="font-libre-caslon text-[26px] leading-tight">
        {block.title}
      </h2>
      <p className="text-base leading-[22px] text-white/90">{block.body}</p>
      {block.dateNote && (
        <p className="text-base font-semibold text-white">{block.dateNote}</p>
      )}
      <div className="mt-1">
        <a
          href={block.cta.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md bg-white px-4 py-2 text-sm font-semibold text-evergreen transition-colors hover:bg-mint"
        >
          {block.cta.label}
          <ArrowUpRight className="size-4" />
        </a>
      </div>
    </div>
  );
}
