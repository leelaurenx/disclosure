import { Lightbulb } from "lucide-react";
import type { Block } from "../../content/types";
import { cn } from "../../lib/cn";
import { ArticlePreview } from "./ArticlePreview";
import { SectionCard, SectionHeading, TakeawayStrip } from "./primitives";

const BADGE_COLORS = ["bg-seafoam", "bg-clover", "bg-grass", "bg-lime"];

export function SummaryBlock({ text, plan }: { text: string; plan?: string }) {
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-gray-200 bg-white px-6 py-5">
      <p className="text-base font-semibold uppercase leading-[1.2] tracking-[0.16px] text-clover">
        Summary
      </p>
      <p className="text-base leading-[22px] text-black">{text}</p>
      {plan && <p className="text-base leading-[22px] text-black">{plan}</p>}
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
  step,
}: {
  block: Extract<Block, { type: "numberedList" }>;
  step?: string;
}) {
  return (
    <SectionCard border="sand">
      <SectionHeading
        title={block.title}
        optionalText={block.optionalText}
        step={step}
      />
      <div className="flex flex-col gap-4">
        {block.items.map((item, i) => (
          <div key={i} className="flex items-center gap-2">
            <span
              className={cn(
                "flex size-10 shrink-0 items-center justify-center rounded-full text-2xl font-semibold text-white",
                BADGE_COLORS[i % BADGE_COLORS.length],
              )}
            >
              {i + 1}
            </span>
            <p className="text-base leading-[22px] text-black">
              {item.heading && (
                <span className="font-semibold">{item.heading}: </span>
              )}
              {item.text}
            </p>
          </div>
        ))}
      </div>
      {block.takeaway && <TakeawayStrip>{block.takeaway}</TakeawayStrip>}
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
        <p className="whitespace-pre-line text-base leading-[22px] text-gray-800">
          {text}
        </p>
      </div>
    </div>
  );
}

export function AdditionalReadingBlock({
  block,
  step,
}: {
  block: Extract<Block, { type: "additionalReading" }>;
  step?: string;
}) {
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="h-px w-full bg-gray-200" />
      {step && (
        <p className="text-sm font-semibold uppercase leading-[1.2] tracking-[0.16px] text-clover">
          {step}
        </p>
      )}
      <h2 className="font-libre-caslon text-[32px] leading-none text-black">
        Additional reading
      </h2>
      {block.items.map((item, i) => (
        <ArticlePreview
          key={i}
          title={item.title}
          url={item.url}
          category={item.category}
          description={item.description}
          time={item.time}
          thumb={item.thumb ?? "/img/reading-thumb.png"}
        />
      ))}
    </div>
  );
}
