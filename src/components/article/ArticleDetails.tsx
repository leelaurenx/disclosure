import { Clock } from "lucide-react";
import type { Day } from "../../content/types";

// Figma "Article details": Libre Caslon 44 title, a reviewed-by byline (the
// Prosper Clinical Team, linked), then a reading-time estimate.
export function ArticleDetails({ day }: { day: Day }) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="font-libre-caslon text-[32px] leading-[1.15] tracking-[-0.44px] text-black sm:text-[44px] sm:leading-[1.2]">
        {day.title}
      </h1>

      <div className="flex flex-wrap items-center gap-4">
        <p className="text-sm text-gray-800">
          Medically reviewed by the{" "}
          <a
            href="https://www.prosperhealth.io/our-team-page"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-royal underline"
          >
            Prosper Clinical Team
          </a>
        </p>
      </div>

      <div className="flex items-center gap-2">
        <span className="flex items-center gap-1 text-sm text-gray-700">
          <Clock className="size-4" />
          {day.readingMinutes} min read
        </span>
      </div>
    </div>
  );
}
