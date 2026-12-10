import { cn } from "../../lib/cn";
import { setRelevance, useCourseState } from "../../store/useCourseState";
import { SectionCard, SectionHeading } from "./primitives";

export function RelevanceRating({ day, step }: { day: number; step?: string }) {
  const { relevance } = useCourseState();
  const value = relevance[day];
  return (
    <SectionCard border="sand">
      <SectionHeading
        title="How relevant was today's content?"
        optionalText="1 is not at all relevant, 10 is very relevant."
        step={step}
      />
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            onClick={() => setRelevance(day, n)}
            aria-pressed={value === n}
            className={cn(
              "size-10 rounded-md border-2 text-sm font-semibold transition-colors",
              value === n
                ? "border-clover bg-clover text-white"
                : "border-gray-200 bg-white text-gray-800 hover:border-grass",
            )}
          >
            {n}
          </button>
        ))}
      </div>
      {value && <p className="text-sm font-semibold text-clover">Thanks, saved.</p>}
    </SectionCard>
  );
}
