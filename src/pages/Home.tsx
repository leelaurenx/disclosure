import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { MyProgress } from "../components/article/MyProgress";
import { SiteHeader } from "../components/SiteHeader";
import { courseMeta, getDay } from "../content";
import { Button } from "../ds/Button";
import { cn } from "../lib/cn";
import {
  setCourseState,
  useCourseState,
} from "../store/useCourseState";

export function Home() {
  const state = useCourseState();

  return (
    <div className="min-h-screen bg-eggshell">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        {/* Hero */}
        <div className="relative overflow-hidden rounded-3xl bg-evergreen px-6 py-10 text-white sm:px-10 sm:py-12">
          <div className="absolute -right-10 -top-10 size-48 rounded-full bg-grass/30 blur-2xl motion-safe:animate-drift" />
          <div className="relative">
            <p className="text-sm font-medium text-lime">A 7-day course</p>
            <h1 className="mt-2 max-w-xl font-libre-caslon text-3xl leading-tight sm:text-4xl">
              Telling people about your diagnosis
            </h1>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-white/90">
              One short, interactive read a day to help you decide whether, and
              how, to share your autism diagnosis with family, friends, and at
              work. Validated content from Prosper's Clinical team.
            </p>
            <div className="mt-6">
              <Button asChild size="lg" className="bg-white text-evergreen hover:bg-mint">
                <Link to="/day/1">
                  Start Day 1 <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Goal + identity rating */}
        <section className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 sm:p-7">
          <h2 className="font-libre-caslon text-xl text-black">
            Set your goal for the week
          </h2>
          <p className="mt-1.5 text-sm text-gray-800">
            In a few words — for example, “decide whether to tell my parents” or
            “figure out what to say to my boss.” We'll check in on it at the end.
          </p>
          <input
            className="mt-4 h-11 w-full rounded-md border-2 border-gray-200 bg-white px-3 text-base text-black placeholder:text-gray-700 focus:border-clover focus:outline-none"
            placeholder="My goal for this course is…"
            value={state.goal}
            onChange={(e) => setCourseState({ goal: e.target.value })}
          />

          <h3 className="mt-6 text-sm font-medium text-black">
            In the last two weeks, how have you felt about your neurodivergent
            identity?
          </h3>
          <p className="mt-1 text-sm text-gray-700">
            1 is extremely poorly, 7 is extremely good.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {Array.from({ length: 7 }, (_, i) => i + 1).map((n) => {
              const active = state.identityRating === n;
              return (
                <button
                  key={n}
                  onClick={() => setCourseState({ identityRating: n })}
                  aria-pressed={active}
                  className={cn(
                    "size-10 rounded-lg border-2 text-sm font-semibold transition-colors",
                    active
                      ? "border-clover bg-clover text-white"
                      : "border-gray-200 bg-white text-gray-800 hover:border-grass",
                  )}
                >
                  {n}
                </button>
              );
            })}
          </div>
        </section>

        {/* Day grid */}
        <section className="mt-8">
          <h2 className="font-libre-caslon text-xl text-black">The 7 days</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {courseMeta.map((m) => {
              const done = state.completed.includes(m.day);
              const ready = !!getDay(m.day);
              return (
                <Link
                  key={m.day}
                  to={`/day/${m.day}`}
                  className="group flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-4 transition-colors hover:border-clover"
                >
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
                      done ? "bg-clover text-white" : "bg-mint text-clover",
                    )}
                  >
                    {done ? <Check className="size-4" strokeWidth={3} /> : m.day}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-medium text-gray-700">
                      Day {m.day} · {m.dateLabel}
                    </span>
                    <span className="mt-0.5 block font-medium leading-snug text-black">
                      {m.title}
                    </span>
                    {!ready && (
                      <span className="mt-1 inline-block text-xs text-gray-700">
                        Coming soon in this prototype
                      </span>
                    )}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <div className="mt-8">
          <MyProgress current={0} />
        </div>
      </main>
    </div>
  );
}
