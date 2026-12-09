import { ArrowLeft, ArrowRight } from "lucide-react";
import * as React from "react";
import { Link, useParams } from "react-router-dom";
import { ArticleDetails } from "../components/article/ArticleDetails";
import { ArticleRenderer } from "../components/article/ArticleRenderer";
import { MyProgress } from "../components/article/MyProgress";
import { DayTabs } from "../components/article/DayTabs";
import { RelevanceRating } from "../components/article/RelevanceRating";
import { SiteHeader } from "../components/SiteHeader";
import { getDay, getMeta, TOTAL_DAYS } from "../content";
import { asset } from "../lib/asset";
import { Button } from "../ds/Button";
import { markComplete } from "../store/useCourseState";

export function DayPage() {
  const params = useParams();
  const day = Number(params.day);
  const meta = getMeta(day);
  const content = getDay(day);
  const bottomRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [day]);

  // Reaching the bottom of the article counts as completing the day.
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
  const next = day < TOTAL_DAYS ? day + 1 : null;

  return (
    <div className="min-h-screen bg-eggshell">
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1200px] px-5 py-6 sm:px-8 sm:py-8">
        <DayTabs current={day} />

        {!meta ? (
          <p className="mt-8 text-gray-800">That day doesn't exist.</p>
        ) : content ? (
          <>
            <div className="mt-8 flex flex-col gap-10 lg:flex-row lg:gap-16">
              {/* Article column (800px) */}
              <div className="flex min-w-0 flex-col gap-4 lg:w-[800px]">
                <ArticleDetails day={content} />
                <Thumbnail hero={content.hero} className="lg:hidden" />
                <div className="mt-4">
                  <ArticleRenderer day={day} blocks={content.blocks} />
                </div>
                <div className="mt-2">
                  <RelevanceRating day={day} />
                </div>

                {/* Prev / next */}
                <div className="mt-6 flex items-center justify-between">
                  {prev ? (
                    <Button variant="tertiary" size="md" asChild>
                      <Link to={`/day/${prev}`}>
                        <ArrowLeft className="size-4" /> Day {prev}
                      </Link>
                    </Button>
                  ) : (
                    <span />
                  )}
                  {next ? (
                    <Button variant="tertiary" size="md" asChild>
                      <Link to={`/day/${next}`}>
                        Day {next} <ArrowRight className="size-4" />
                      </Link>
                    </Button>
                  ) : (
                    <Button variant="tertiary" size="md" asChild>
                      <Link to="/check-in">
                        Course check-in <ArrowRight className="size-4" />
                      </Link>
                    </Button>
                  )}
                </div>
              </div>

              {/* Thumbnail sidebar (344px square) */}
              <div className="hidden lg:block lg:w-[344px] lg:shrink-0">
                <Thumbnail hero={content.hero} />
              </div>
            </div>
          </>
        ) : (
          <PlaceholderDay meta={meta} />
        )}

        <div ref={bottomRef} className="mt-12">
          <MyProgress current={day} />
        </div>
      </main>
    </div>
  );
}

function Thumbnail({ hero, className }: { hero?: string; className?: string }) {
  return (
    <div
      className={
        "w-full overflow-hidden rounded-xl bg-honeydew bg-cover bg-center " +
        "aspect-[4/3] lg:aspect-square lg:size-[344px] " +
        (className ?? "")
      }
      style={hero ? { backgroundImage: `url(${asset(hero)})` } : undefined}
      role="img"
      aria-label="Article illustration"
    />
  );
}

function PlaceholderDay({ meta }: { meta: { title: string; day: number } }) {
  return (
    <div className="mt-8 lg:w-[800px]">
      <h1 className="font-libre-caslon text-[44px] leading-[1.2] tracking-[-0.44px] text-black">
        {meta.title}
      </h1>
      <div className="mt-6 rounded-xl border border-dashed border-grass/60 bg-honeydew/50 p-8 text-center">
        <p className="text-gray-800">
          This day's content is being built out in the prototype. Day 1 is
          complete — start there to see the full article template.
        </p>
        <div className="mt-4">
          <Button asChild variant="secondary" size="md">
            <Link to="/day/1">Go to Day 1</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
