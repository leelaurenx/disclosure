import { motion } from "framer-motion";
import { Check } from "lucide-react";
import * as React from "react";
import { Link } from "react-router-dom";
import { useCourse, useCoursePath } from "../../content/CourseContext";
import { cn } from "../../lib/cn";
import { useCourseState } from "../../store/useCourseState";

// The beige folder-style day tab row. Styling mirrors the Prosper design system
// PageTabs component (packages/frontend/src/components/PageTabs): beige bar,
// eggshell active tab that slides between positions, `hover:bg-suede` on the
// inactive tabs, and the same type/spacing tokens. Two things the DS component
// doesn't offer are kept here: a clover completion check on finished days
// (`showChecks`) and auto-scrolling the active tab to centre when the bar
// overflows, so neighbours (e.g. Day 7 when Day 6 is active) stay visible.
export function DayTabs({
  current,
  showChecks = false,
}: {
  current: number;
  showChecks?: boolean;
}) {
  const course = useCourse();
  const base = useCoursePath();
  const { completed } = useCourseState();
  const layoutId = React.useId();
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
      className="no-scrollbar flex w-full max-w-full gap-2 overflow-x-auto rounded-tl-md rounded-tr-md bg-beige px-2 pt-2"
    >
      {course.meta.map((m) => {
        const active = m.day === current;
        const done = showChecks && completed.includes(m.day);
        return (
          <Link
            key={m.day}
            ref={active ? activeRef : undefined}
            to={`${base}/day/${m.day}`}
            className={cn(
              "relative flex min-h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-tl-md rounded-tr-md px-3 py-2 font-figtree text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:min-h-10",
              active ? "text-black" : "text-gray-800 hover:bg-suede",
            )}
          >
            {active && (
              <motion.span
                layoutId={`day-tab-bg-${layoutId}`}
                className="absolute inset-0 rounded-tl-md rounded-tr-md bg-eggshell"
                transition={{ type: "spring", bounce: 0.15, duration: 0.4 }}
              />
            )}
            {done && <Check className="relative z-10 size-3.5 text-clover" />}
            <span className="relative z-10">
              Day {m.day}: {m.tabTitle}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
