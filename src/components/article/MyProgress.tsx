import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { TOTAL_DAYS } from "../../content";
import { useCourseState } from "../../store/useCourseState";
import { DayTabs } from "./DayTabs";

// Figma "My progress": Libre Caslon heading, the beige day tabs (with completion
// checks), and a row that points at the next day.
export function MyProgress({ current }: { current: number }) {
  const { completed } = useCourseState();
  const next = current < TOTAL_DAYS ? current + 1 : null;

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="h-px w-full bg-gray-200" />
      <div className="flex items-end justify-between">
        <h2 className="font-libre-caslon text-[32px] leading-none text-black">
          My progress
        </h2>
        <span className="text-sm font-medium text-gray-700">
          {completed.length} of {TOTAL_DAYS} days
        </span>
      </div>

      <DayTabs current={current} showChecks />

      <div className="flex items-center gap-2">
        <p className="flex-1 text-sm leading-[18px] text-gray-800">
          {next
            ? `Day ${next} is ready whenever you are.`
            : "You've reached the last day of the course."}
        </p>
        {next ? (
          <Link
            to={`/day/${next}`}
            className="flex h-8 items-center gap-1.5 rounded-md bg-white px-3 text-xs font-semibold text-royal hover:bg-gray-100"
          >
            Go to Day {next}
            <ArrowRight className="size-4" />
          </Link>
        ) : (
          <Link
            to="/check-in"
            className="flex h-8 items-center gap-1.5 rounded-md bg-white px-3 text-xs font-semibold text-royal hover:bg-gray-100"
          >
            Course check-in
            <ArrowRight className="size-4" />
          </Link>
        )}
      </div>
    </div>
  );
}
