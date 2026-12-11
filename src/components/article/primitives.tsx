import * as React from "react";
import { cn } from "../../lib/cn";
import { useCourse } from "../../content/CourseContext";

/** The shared card used by Checklist / Numbered list / Form list / Talking
 *  points — white, 1px border (sand by default), 12px radius, 24px padding. */
export function SectionCard({
  children,
  border = "sand",
  className,
}: {
  children: React.ReactNode;
  border?: "sand" | "gray";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 rounded-xl border bg-white p-6",
        border === "sand" ? "border-sand" : "border-gray-200",
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * Card header: an optional step label (e.g. "Step 1", "Optional") + the card
 * title as an uppercase eyebrow, then the instruction line in body-size dark
 * text. When `prominent` is set (the "Your turn" cards), the instruction/question
 * becomes the largest text in the card, with the eyebrow small above it.
 */
export function SectionHeading({
  title,
  optionalText,
  step,
  color = "black",
  prominent = false,
}: {
  title: string;
  optionalText?: string;
  step?: string;
  color?: "black" | "clover";
  prominent?: boolean;
}) {
  const eyebrow = (
    <p className="text-sm font-semibold uppercase leading-[1.2] tracking-[0.16px]">
      {step && <span className="text-clover">{step}</span>}
      {step && <span className="text-gray-400">{"  ·  "}</span>}
      <span className={color === "clover" ? "text-clover" : "text-black"}>
        {title}
      </span>
    </p>
  );

  return (
    <div className="flex flex-col gap-2">
      {eyebrow}
      {optionalText &&
        (prominent ? (
          <p className="text-[22px] font-semibold leading-tight text-black">
            {optionalText}
          </p>
        ) : (
          <p className="text-base leading-[22px] text-black">{optionalText}</p>
        ))}
    </div>
  );
}

/** A tinted strip at the bottom of a card that sums it up — body size, dark
 *  text, so it reads as part of the card rather than loose body copy. */
export function TakeawayStrip({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-lg bg-honeydew px-4 py-3 text-base leading-[22px] text-black">
      {children}
    </div>
  );
}

/** The reassurance line shown under every field where a client types. */
export function PrivacyNote({ className }: { className?: string }) {
  const { fieldPrivacyNote } = useCourse();
  return (
    <p className={cn("text-xs leading-4 text-gray-700", className)}>
      {fieldPrivacyNote}
    </p>
  );
}
