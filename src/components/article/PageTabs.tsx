import { Link } from "react-router-dom";
import { courseMeta } from "../../content";
import { cn } from "../../lib/cn";

// Figma "Page tabs": a beige bar with folder-style tabs. The active tab is an
// eggshell tab that reads as lifted out of the bar.
export function PageTabs({ current }: { current: number }) {
  return (
    <div className="flex w-full items-center gap-2 overflow-x-auto rounded-t-md bg-beige px-2 pt-2">
      {courseMeta.map((m) => {
        const active = m.day === current;
        return (
          <Link
            key={m.day}
            to={`/day/${m.day}`}
            className={cn(
              "flex h-[34px] shrink-0 items-center rounded-t-md px-3 py-1.5 text-sm transition-colors",
              active
                ? "bg-eggshell font-medium text-black"
                : "bg-beige font-medium text-gray-600 hover:text-gray-800",
            )}
          >
            Day {m.day}: {m.tabTitle}
          </Link>
        );
      })}
    </div>
  );
}
