import { Clock, Headphones } from "lucide-react";
import type { Day } from "../../content/types";

// Figma "Article details": Libre Caslon 44 title, byline (written by + reviewed
// by, names as Royal links), then a Listen button + time estimate.
export function ArticleDetails({ day }: { day: Day }) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="font-libre-caslon text-[44px] leading-[1.2] tracking-[-0.44px] text-black">
        {day.title}
      </h1>

      <div className="flex flex-wrap items-center gap-4">
        <p className="text-sm text-gray-800">
          Written by{" "}
          <span className="font-semibold text-royal underline">{day.author}</span>
        </p>
        <p className="text-sm text-gray-800">
          Medically reviewed by{" "}
          <span className="font-semibold text-royal underline">
            {day.reviewedBy}
          </span>
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button className="flex h-8 items-center justify-center gap-1.5 rounded-md bg-white px-3 text-xs font-semibold text-royal hover:bg-gray-100">
          <Headphones className="size-4" />
          Listen
        </button>
        <span className="flex items-center gap-1 text-sm text-gray-700">
          <Clock className="size-4" />
          {day.readingMinutes} min read
        </span>
      </div>
    </div>
  );
}
