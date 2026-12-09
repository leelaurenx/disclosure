import * as React from "react";
import { ChevronDown, Clock, Lightbulb } from "lucide-react";
import type { Block } from "../../content/types";
import { asset } from "../../lib/asset";
import { cn } from "../../lib/cn";
import { SectionCard, SectionHeading } from "./primitives";

const BADGE_COLORS = ["bg-seafoam", "bg-clover", "bg-grass", "bg-lime"];

export function SummaryBlock({ text }: { text: string }) {
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-gray-200 bg-white px-6 py-5">
      <p className="text-base font-semibold uppercase leading-[1.2] tracking-[0.16px] text-clover">
        Summary
      </p>
      <p className="text-base leading-[22px] text-black">{text}</p>
    </div>
  );
}

export function ParagraphBlock({ text }: { text: string }) {
  return <p className="text-base leading-[22px] text-black">{text}</p>;
}

export function SubheaderBlock({ text }: { text: string }) {
  return (
    <h2 className="font-libre-caslon text-[26px] leading-tight text-black">
      {text}
    </h2>
  );
}

export function NumberedListBlock({
  block,
}: {
  block: Extract<Block, { type: "numberedList" }>;
}) {
  return (
    <SectionCard border="sand">
      <SectionHeading title={block.title} optionalText={block.optionalText} />
      <div className="flex flex-col gap-4">
        {block.items.map((item, i) => (
          <div key={i} className="flex items-start gap-2">
            <span
              className={cn(
                "flex size-10 shrink-0 items-center justify-center rounded-full text-2xl font-semibold text-white",
                BADGE_COLORS[i % BADGE_COLORS.length],
              )}
            >
              {i + 1}
            </span>
            <p className="pt-1 text-base leading-[22px] text-black">
              {item.heading && (
                <span className="font-semibold">{item.heading}. </span>
              )}
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

export function TipBlock({ title = "Tip", text }: { title?: string; text: string }) {
  return (
    <div className="flex gap-4 rounded-xl bg-beige p-6">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white">
        <Lightbulb className="size-5 text-burnt" />
      </span>
      <div className="flex flex-col gap-1.5">
        <p className="text-base font-semibold uppercase leading-[1.2] tracking-[0.16px] text-black">
          {title}
        </p>
        <p className="text-base leading-[22px] text-gray-800">{text}</p>
      </div>
    </div>
  );
}

export function AdditionalReadingBlock({
  block,
}: {
  block: Extract<Block, { type: "additionalReading" }>;
}) {
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="h-px w-full bg-gray-200" />
      <h2 className="font-libre-caslon text-[32px] leading-none text-black">
        Additional reading
      </h2>
      {block.items.map((item, i) => (
        <a
          key={i}
          href={item.url ?? "#"}
          target={item.url ? "_blank" : undefined}
          rel={item.url ? "noreferrer" : undefined}
          onClick={(e) => !item.url && e.preventDefault()}
          className="flex gap-6 rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-clover"
        >
          <div
            className="size-[84px] shrink-0 rounded-md bg-cover bg-center"
            style={{
              backgroundImage: `url(${asset(item.thumb ?? "/img/reading-thumb.png")})`,
            }}
          />
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <p className="text-base font-semibold uppercase leading-[1.2] tracking-[0.16px] text-clover">
              {item.category}
            </p>
            <p className="text-base font-semibold leading-[22px] text-black">
              {item.title}
            </p>
            <p className="line-clamp-2 text-sm leading-[18px] text-gray-800">
              {item.description}
            </p>
            {item.time && (
              <span className="mt-1 flex items-center gap-1 text-sm text-gray-700">
                <Clock className="size-4" />
                {item.time}
              </span>
            )}
          </div>
        </a>
      ))}
    </div>
  );
}

export function SourcesBlock({
  title = "Sources",
  items,
}: {
  title?: string;
  items: string[];
}) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="w-full border-t border-gray-200 pt-2">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between py-2 text-left"
      >
        <span className="font-libre-caslon text-[26px] text-black">{title}</span>
        <ChevronDown
          className={cn("size-5 text-gray-700 transition-transform", open && "rotate-180")}
        />
      </button>
      {open && (
        <ul className="flex flex-col gap-1.5 pb-2 pl-1">
          {items.map((s, i) => (
            <li key={i} className="text-sm leading-[18px] text-gray-700">
              {s}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
