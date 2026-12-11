import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import type { Block, ResourceLink } from "../../content/types";
import { cn } from "../../lib/cn";
import { useCourse } from "../../content/CourseContext";
import { FormTextarea } from "../../ds/FormTextarea";
import { setAnswer, useCourseState } from "../../store/useCourseState";
import { ArticlePreview } from "./ArticlePreview";
import { PrivacyNote, SectionCard, SectionHeading } from "./primitives";

function RevealLink({ link }: { link: ResourceLink }) {
  return (
    <ArticlePreview
      className="mt-3"
      title={link.label}
      url={link.url}
      description={link.note}
      category={link.category}
      time={link.time}
      thumb={link.thumb}
      anchorText={link.anchorText}
      comingSoon={link.comingSoon}
    />
  );
}

export function ChecklistBlock({
  day,
  blockId,
  block,
  step,
}: {
  day: number;
  blockId: string;
  block: Extract<Block, { type: "checklist" }>;
  step?: string;
}) {
  const state = useCourseState();
  const { freeTextPlaceholder } = useCourse();
  const key = `${day}:${blockId}`;
  // Multi-select: any number of options can apply. Selections are stored as a
  // comma-joined list of option ids (a single id stays valid, so older saved
  // answers still load).
  const raw = state.answers[key] || "";
  const selectedIds = raw ? raw.split(",").filter(Boolean) : [];
  const anySelected = selectedIds.length > 0;
  const otherKey = `${blockId}:other`;

  function toggle(id: string) {
    const next = selectedIds.includes(id)
      ? selectedIds.filter((x) => x !== id)
      : [...selectedIds, id];
    setAnswer(day, blockId, next.join(","));
  }

  return (
    <SectionCard border="sand">
      <SectionHeading
        title={block.title}
        optionalText={block.optionalText}
        step={step}
        prominent
      />

      <div role="group" className="flex flex-col gap-2.5">
        {block.options.map((opt) => {
          const active = selectedIds.includes(opt.id);
          const followUp = block.followUps.find((f) => f.optionId === opt.id);
          return (
            <div key={opt.id} className="flex flex-col gap-2.5">
              <button
                type="button"
                role="checkbox"
                aria-checked={active}
                onClick={() => toggle(opt.id)}
                className={cn(
                  "flex w-full items-start gap-2 rounded-md p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clover/40",
                  active
                    ? "border-2 border-clover bg-mint"
                    : "border border-gray-200 bg-white hover:border-gray-400 hover:bg-gray-50",
                )}
              >
                <span
                  className={cn(
                    "mt-[3px] flex size-4 shrink-0 items-center justify-center rounded-[5px] border",
                    active ? "border-clover bg-clover" : "border-gray-400 bg-white",
                  )}
                >
                  {active && (
                    <Check className="size-2.5 text-white" strokeWidth={3} />
                  )}
                </span>
                <span
                  className={cn(
                    "text-base text-black",
                    active ? "font-semibold leading-[22px]" : "leading-5",
                  )}
                >
                  {opt.label}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {active && (followUp || opt.freeText) && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="flex flex-col gap-3 overflow-hidden pl-8"
                  >
                    {opt.freeText && (
                      <div className="flex flex-col gap-1">
                        <FormTextarea
                          placeholder={freeTextPlaceholder}
                          value={state.answers[`${day}:${otherKey}`] ?? ""}
                          onChange={(e) => setAnswer(day, otherKey, e.target.value)}
                        />
                        <PrivacyNote />
                      </div>
                    )}
                    {followUp && (
                      <div className="rounded-lg bg-honeydew p-4">
                        <p className="text-base leading-[22px] text-clover">
                          {followUp.body}
                        </p>
                        {typeof followUp.coversDay === "number" && (
                          <p className="mt-2 text-sm font-semibold uppercase tracking-[0.16px] text-clover">
                            More on Day {followUp.coversDay}
                          </p>
                        )}
                        {followUp.link && <RevealLink link={followUp.link} />}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {block.sharedFollowUp && anySelected && (
        <div className="rounded-lg border border-dashed border-grass/60 bg-honeydew/60 p-4">
          <p className="text-base leading-[22px] text-clover">
            {block.sharedFollowUp.body}
          </p>
          {block.sharedFollowUp.link && (
            <RevealLink link={block.sharedFollowUp.link} />
          )}
        </div>
      )}
    </SectionCard>
  );
}
