import { Check } from "lucide-react";
import * as React from "react";
import { Link } from "react-router-dom";
import { courseMeta } from "../../content";
import { cn } from "../../lib/cn";
import { useCourseState } from "../../store/useCourseState";

// The beige folder-style day tab row, shared by the top-of-page nav and the
// bottom "My progress" block. The active tab is an eggshell tab lifted out of
// the bar. When the tabs overflow the bar's width, the active tab is scrolled to
// center so its neighbours (e.g. Day 7 when Day 6 is active) stay visible.
// With `showChecks`, completed days get a clover check.
export function DayTabs({
  current,
  showChecks = false,
}: {
  current: number;
  showChecks?: boolean;
}) {
  const { completed } = useCourseState();
  const scrollerRef = React.useRef<HTMLDivElement>(null);
  const activeRef = React.useRef<HTMLAnchorElement>(null);

  React.useEffect(() => {
    const scroller = scrollerRef.current;
    const tab = activeRef.current;
    if (!scroller || !tab) return;
    const offset =
      tab.offsetLeft - (scroller.clientWidth - tab.clientWidth) / 2;
    scroller.scrollTo({ left: Math.max(0, offset) });
  }, [current]);

  return (
    <div
      ref={scrollerRef}
      className="no-scrollbar relative flex w-full items-center gap-2 overflow-x-auto rounded-t-md bg-beige px-2 pt-2"
    >
      {courseMeta.map((m) => {
        const active = m.day === current;
        const done = showChecks && completed.includes(m.day);
        return (
          <Link
            key={m.day}
            ref={active ? activeRef : undefined}
            to={`/day/${m.day}`}
            className={cn(
              "flex h-[34px] shrink-0 items-center gap-1.5 rounded-t-md px-3 py-1.5 text-sm font-medium transition-colors",
              active
                ? "bg-eggshell text-black"
                : "bg-beige text-gray-600 hover:text-gray-800",
            )}
          >
            {done && <Check className="size-3.5 text-clover" />}
            Day {m.day}: {m.tabTitle}
          </Link>
        );
      })}
    </div>
  );
}
