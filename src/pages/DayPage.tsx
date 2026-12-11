import { ArrowLeft, ArrowRight, Download, Loader2 } from "lucide-react";
import * as React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArticleDetails } from "../components/article/ArticleDetails";
import { ArticleRenderer } from "../components/article/ArticleRenderer";
import { DayTabs } from "../components/article/DayTabs";
import { IntroModal } from "../components/IntroModal";
import { SiteHeader } from "../components/SiteHeader";
import { useCourse, useCoursePath } from "../content/CourseContext";
import { getDay, getMeta, type Course } from "../content/courses";
import { asset } from "../lib/asset";
import { downloadDaysPdf } from "../lib/downloadPdf";
import { Button } from "../ds/Button";
import { dayHasContent, markComplete, useCourseState } from "../store/useCourseState";

export function DayPage({ intro = false }: { intro?: boolean }) {
  const course = useCourse();
  const params = useParams();
  // The course entry route (/:course) renders this with no :day param → Day 1,
  // and `intro` true so the welcome modal opens. /:course/day/N never opens it.
  const day = params.day ? Number(params.day) : 1;
  const meta = getMeta(course, day);
  const content = getDay(course, day);
  const base = useCoursePath();
  const totalDays = course.meta.length;
  const bottomRef = React.useRef<HTMLDivElement>(null);

  const navigate = useNavigate();
  const [introOpen, setIntroOpen] = React.useState(intro);
  React.useEffect(() => {
    if (intro) setIntroOpen(true);
  }, [intro]);

  // Dismissing the welcome modal (it only appears on the course entry URL,
  // /:course) advances to /:course/day/1, so the URL reflects being past the
  // intro and a refresh won't reopen it.
  function dismissIntro() {
    setIntroOpen(false);
    navigate(`${base}/day/1`, { replace: true });
  }

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [day]);

  // Reaching the end of the article (an invisible sentinel) counts as completing
  // the day.
  React.useEffect(() => {
    if (!content) return;
    const el = bottomRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) markComplete(day);
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [day, content]);

  const prev = day > 1 ? day - 1 : null;
  const next = day < totalDays ? day + 1 : null;

  return (
    <div className="min-h-screen bg-eggshell">
      {introOpen && <IntroModal onClose={dismissIntro} />}
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1200px] px-5 py-4 sm:px-8 sm:py-8">
        <DayTabs current={day} showChecks />

        {!meta ? (
          <p className="mt-8 text-gray-800">That day doesn't exist.</p>
        ) : content ? (
          <div className="mt-6 flex flex-col gap-8 sm:mt-8 lg:flex-row lg:gap-16">
            {/* Article column (800px) */}
            <div className="flex min-w-0 flex-col gap-4 lg:w-[800px]">
              <ArticleDetails day={content} />
              <Thumbnail
                hero={content.hero}
                className="aspect-[16/9] sm:aspect-[21/9] lg:hidden"
              />
              <div className="mt-4">
                <ArticleRenderer day={day} blocks={content.blocks} />
              </div>

              {/* Prev / next, with the download button(s) centered between them.
                  The buttons download a PDF generated entirely in the browser
                  from this device's saved answers — nothing is uploaded — and
                  appear only once the reader has added something. */}
              <div className="mt-6 flex items-center justify-between gap-3">
                {prev ? (
                  <Button variant="tertiary" size="md" asChild>
                    <Link to={`${base}/day/${prev}`}>
                      <ArrowLeft className="size-4" /> Day {prev}
                    </Link>
                  </Button>
                ) : (
                  <span />
                )}
                <DownloadButtons course={course} day={day} isLast={!next} />
                {next ? (
                  <Button variant="tertiary" size="md" asChild>
                    <Link to={`${base}/day/${next}`}>
                      Day {next} <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                ) : (
                  <Button variant="tertiary" size="md" asChild>
                    <Link to={`${base}/check-in`}>
                      Course check-in <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                )}
              </div>
            </div>

            {/* Thumbnail sidebar (344px square) */}
            <div className="hidden lg:block lg:w-[344px] lg:shrink-0">
              <Thumbnail hero={content.hero} className="aspect-square lg:size-[344px]" />
            </div>
          </div>
        ) : (
          <PlaceholderDay meta={meta} base={base} />
        )}

        {/* Invisible completion marker: finished the day on reaching the end. */}
        <div ref={bottomRef} aria-hidden className="h-px w-full" />
      </main>
    </div>
  );
}

function DownloadButtons({
  course,
  day,
  isLast,
}: {
  course: Course;
  day: number;
  isLast: boolean;
}) {
  const state = useCourseState();
  const [busy, setBusy] = React.useState<null | "day" | "course">(null);

  const thisDay = dayHasContent(state, day);
  const anyDay = course.meta.some((m) => dayHasContent(state, m.day));

  async function run(kind: "day" | "course") {
    if (busy) return;
    setBusy(kind);
    try {
      if (kind === "day") {
        await downloadDaysPdf(course, [day], `Prosper-${course.id}-Day-${day}.pdf`);
      } else {
        const days = course.meta.map((m) => m.day);
        await downloadDaysPdf(course, days, `Prosper-${course.id}-course.pdf`);
      }
    } finally {
      setBusy(null);
    }
  }

  // Only appears once the reader has added something.
  if (!thisDay && !(isLast && anyDay)) return <span />;

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {thisDay && (
        <Button
          variant="secondary"
          size="md"
          disabled={busy !== null}
          onClick={() => run("day")}
        >
          {busy === "day" ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Download className="size-4" />
          )}
          Download Day {day}
        </Button>
      )}
      {isLast && anyDay && (
        <Button
          variant="primary"
          size="md"
          disabled={busy !== null}
          onClick={() => run("course")}
        >
          {busy === "course" ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Download className="size-4" />
          )}
          Download course
        </Button>
      )}
    </div>
  );
}

function Thumbnail({ hero, className }: { hero?: string; className?: string }) {
  return (
    <div
      className={
        "w-full overflow-hidden rounded-xl bg-honeydew bg-cover bg-center " +
        (className ?? "")
      }
      style={hero ? { backgroundImage: `url(${asset(hero)})` } : undefined}
      role="img"
      aria-label="Article illustration"
    />
  );
}

function PlaceholderDay({
  meta,
  base,
}: {
  meta: { title: string; day: number };
  base: string;
}) {
  return (
    <div className="mt-8 lg:w-[800px]">
      <h1 className="font-libre-caslon text-[32px] leading-[1.2] tracking-[-0.44px] text-black sm:text-[44px]">
        {meta.title}
      </h1>
      <div className="mt-6 rounded-xl border border-dashed border-grass/60 bg-honeydew/50 p-8 text-center">
        <p className="text-gray-800">
          This day's content is being built out in the prototype. Day 1 is
          complete, start there to see the full article template.
        </p>
        <div className="mt-4">
          <Button asChild variant="secondary" size="md">
            <Link to={`${base}/day/1`}>Go to Day 1</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
