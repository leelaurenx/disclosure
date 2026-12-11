import { Link } from "react-router-dom";
import { SiteHeader } from "../components/SiteHeader";
import { useCourse, useCoursePath } from "../content/CourseContext";
import { FormTextarea } from "../ds/FormTextarea";
import { Button } from "../ds/Button";
import { cn } from "../lib/cn";
import { setCheckIn, useCourseState } from "../store/useCourseState";
import { PrivacyNote } from "../components/article/primitives";

function Chips({
  count,
  value,
  onSelect,
  lowLabel,
  highLabel,
}: {
  count: number;
  value: number | null;
  onSelect: (n: number) => void;
  lowLabel: string;
  highLabel: string;
}) {
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: count }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            onClick={() => onSelect(n)}
            aria-pressed={value === n}
            className={cn(
              "size-10 rounded-lg border-2 text-sm font-semibold transition-colors",
              value === n
                ? "border-clover bg-clover text-white"
                : "border-gray-200 bg-white text-gray-800 hover:border-grass",
            )}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="mt-1.5 flex justify-between text-xs text-gray-700">
        <span>{lowLabel}</span>
        <span>{highLabel}</span>
      </div>
    </div>
  );
}

export function CheckIn() {
  const course = useCourse();
  const base = useCoursePath();
  const state = useCourseState();
  const { checkIn } = state;
  const c = course.checkIn;

  return (
    <div className="min-h-screen bg-eggshell">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        <p className="text-sm font-medium text-clover">{c.eyebrow}</p>
        <h1 className="mt-2 font-libre-caslon text-3xl text-black sm:text-4xl">
          {c.title}
        </h1>
        <p className="mt-3 text-[17px] leading-relaxed text-gray-800">{c.intro}</p>

        <div className="mt-8 flex flex-col gap-6">
          <section className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-7">
            <h2 className="font-libre-caslon text-xl text-black">
              {c.goalHeading}
            </h2>
            <div className="mt-4 flex flex-col gap-2.5">
              {c.goalOptions.map((opt) => {
                const active = checkIn.goalProgress === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setCheckIn({ goalProgress: opt.id })}
                    className={cn(
                      "rounded-xl border-2 p-4 text-left transition-colors",
                      active
                        ? "border-clover bg-honeydew"
                        : "border-gray-200 bg-white hover:border-gray-400 hover:bg-gray-50",
                    )}
                  >
                    <span className="font-medium text-black">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-7">
            <h2 className="font-libre-caslon text-xl text-black">
              {c.rating.heading}
            </h2>
            <div className="mt-4">
              <Chips
                count={c.rating.count}
                value={checkIn.startRating}
                onSelect={(n) => setCheckIn({ startRating: n })}
                lowLabel={c.rating.lowLabel}
                highLabel={c.rating.highLabel}
              />
            </div>
          </section>

          <section className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-7">
            <h2 className="font-libre-caslon text-xl text-black">
              {c.helpfulnessHeading}
            </h2>
            <div className="mt-4">
              <Chips
                count={5}
                value={checkIn.helpfulness}
                onSelect={(n) => setCheckIn({ helpfulness: n })}
                lowLabel="1 · Not helpful"
                highLabel="5 · Very helpful"
              />
            </div>
          </section>

          <section className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-7">
            <FormTextarea
              label={c.openQuestionsLabel}
              placeholder={c.openQuestionsPlaceholder}
              value={checkIn.openQuestions}
              onChange={(e) => setCheckIn({ openQuestions: e.target.value })}
            />
            <PrivacyNote className="mt-1.5" />
          </section>

          {c.feedbackHeading && (
            <section className="rounded-2xl bg-mint p-6 sm:p-7">
              <h2 className="font-libre-caslon text-xl text-black">
                {c.feedbackHeading}
              </h2>
              {c.feedbackSub && (
                <p className="mt-1.5 text-sm text-gray-800">{c.feedbackSub}</p>
              )}
              <div className="mt-4 flex gap-2.5">
                {(["yes", "no"] as const).map((v) => (
                  <Button
                    key={v}
                    variant={checkIn.feedbackCall === v ? "primary" : "secondary"}
                    size="md"
                    onClick={() => setCheckIn({ feedbackCall: v })}
                  >
                    {v === "yes" ? "Yes, I'm in" : "No thanks"}
                  </Button>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="mt-8 border-t border-sand/60 pt-6">
          <Button asChild variant="tertiary" size="md">
            <Link to={`${base}/day/1`}>Back to the course</Link>
          </Button>
        </div>
      </main>
    </div>
  );
}
