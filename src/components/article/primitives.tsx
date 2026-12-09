import * as React from "react";
import { cn } from "../../lib/cn";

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

/** The uppercase eyebrow title + optional gray subtext each card starts with. */
export function SectionHeading({
  title,
  optionalText,
  color = "black",
}: {
  title: string;
  optionalText?: string;
  color?: "black" | "clover";
}) {
  return (
    <div className="flex flex-col gap-2">
      <p
        className={cn(
          "text-base font-semibold uppercase leading-[1.2] tracking-[0.16px]",
          color === "clover" ? "text-clover" : "text-black",
        )}
      >
        {title}
      </p>
      {optionalText && (
        <p className="text-base leading-[22px] text-gray-800">{optionalText}</p>
      )}
    </div>
  );
}
