import * as React from "react";
import { Clock } from "lucide-react";
import {
  BatteryMedium,
  Check,
  Heart,
  Lock,
  Pencil,
  Scale,
  Share2,
  ShieldAlert,
  Speech,
  Square,
  Target,
  UserRound,
  Users,
  Utensils,
  VenetianMask,
} from "lucide-react";
import { getDay, getMeta, type Course } from "../../content/courses";
import type { Block, DayMeta, FormIcon, QuizFollowUp, ResourceLink } from "../../content/types";
import { asset } from "../../lib/asset";
import { cn } from "../../lib/cn";
import { useCourseState } from "../../store/useCourseState";
import { withTextFragment } from "../article/ArticlePreview";

// A deliberately plain, document-style renderer for the PDF export. It avoids the
// rich card/phone/bubble chrome of the live article (which rasterises badly and
// breaks across pages) in favour of simple headings, text and short boxes that
// paginate cleanly. It still shows everything the reader selected or typed, and
// every state of the interactive elements (each reaction, each follow-up).

const ICONS: Record<FormIcon, typeof UserRound> = {
  user: UserRound,
  mask: VenetianMask,
  utensils: Utensils,
  speech: Speech,
  pencil: Pencil,
  heart: Heart,
  target: Target,
  users: Users,
  share: Share2,
  battery: BatteryMedium,
  scale: Scale,
  shield: ShieldAlert,
  lock: Lock,
};

const OPTIONAL = new Set(["resourceList", "additionalReading"]);

export function PrintArticle({ course, day }: { course: Course; day: number }) {
  const meta = getMeta(course, day);
  const content = getDay(course, day);
  if (!meta || !content) return null;

  return (
    <article className="pdf-day flex flex-col gap-5 pt-6 text-black">
      <PrintHeader
        meta={meta}
        reviewedBy={content.reviewedBy}
        minutes={content.readingMinutes}
        hero={content.hero}
      />
      {content.blocks.map((block, i) => (
        <PrintBlock
          key={i}
          day={day}
          blockId={`b${i}`}
          block={block}
          optional={OPTIONAL.has(block.type)}
        />
      ))}
    </article>
  );
}

function PrintHeader({
  meta,
  reviewedBy,
  minutes,
  hero,
}: {
  meta: DayMeta;
  reviewedBy: string;
  minutes: number;
  hero?: string;
}) {
  return (
    <header className="pdf-keep flex flex-col gap-2">
      <img
        src={asset("/img/prosper-logo.png")}
        alt="Prosper Health"
        className="mb-1 h-5 w-auto self-start"
      />
      <p className="text-xs font-semibold uppercase tracking-[0.16px] text-clover">
        Day {meta.day} · {meta.dateLabel}
      </p>
      <h1 className="font-libre-caslon text-[28px] leading-[1.1] text-black">
        {meta.title}
      </h1>
      <p className="flex items-center gap-2 text-xs text-gray-700">
        <span>Medically reviewed by the {reviewedBy}</span>
        <span className="flex items-center gap-1">
          <Clock className="size-3.5" /> {minutes} min read
        </span>
      </p>
      {hero && (
        // Natural aspect ratio (no forced height / object-fit): html2canvas
        // ignores object-fit and stretches, so we let the image size itself.
        <img
          src={asset(hero)}
          alt=""
          className="mt-1 h-auto w-full max-w-[460px] rounded-lg"
        />
      )}
    </header>
  );
}

/** A section with an eyebrow label and optional lead line, separated by a rule. */
function Section({
  eyebrow,
  lead,
  prominent,
  optional,
  children,
}: {
  eyebrow: string;
  lead?: string;
  prominent?: boolean;
  optional?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3 border-t border-gray-200 pt-4">
      <div className="pdf-keep flex flex-col gap-1.5">
        <p className="text-xs font-semibold uppercase tracking-[0.14px] text-clover">
          {optional ? "Optional · " : ""}
          {eyebrow}
        </p>
        {lead &&
          (prominent ? (
            <p className="text-lg font-semibold leading-snug text-black">{lead}</p>
          ) : (
            <p className="text-[15px] leading-relaxed text-gray-800">{lead}</p>
          ))}
      </div>
      {children}
    </section>
  );
}

function AnswerField({ value }: { value: string }) {
  return (
    <div className="whitespace-pre-wrap rounded border border-gray-200 bg-gray-50 px-3 py-2 text-[15px] text-black">
      {value || <span className="italic text-gray-400">(left blank)</span>}
    </div>
  );
}

function Takeaway({ children }: { children: React.ReactNode }) {
  return (
    <p className="pdf-keep rounded bg-honeydew px-3 py-2 text-[15px] leading-relaxed text-black">
      {children}
    </p>
  );
}

/** Small, correctly-proportioned thumbnail (img object-cover renders cleanly;
 *  a background-image div does not). */
function Thumb({ src }: { src?: string }) {
  if (!src) return null;
  return (
    <img
      src={asset(src)}
      alt=""
      className="size-12 shrink-0 rounded object-cover"
    />
  );
}

function LinkItem({ link }: { link: ResourceLink }) {
  const href = link.url ? withTextFragment(link.url, link.anchorText) : undefined;
  return (
    <div className="pdf-keep flex gap-3">
      <Thumb src={link.thumb} />
      <div className="flex flex-col gap-0.5">
        {link.category && (
          <p className="text-[11px] font-semibold uppercase tracking-[0.12px] text-clover">
            {link.category}
            {link.comingSoon ? " · Coming soon" : ""}
          </p>
        )}
        {href ? (
          <a
            href={href}
            className="text-[15px] font-semibold text-royal underline"
          >
            {link.label}
          </a>
        ) : (
          <p className="text-[15px] font-semibold text-black">{link.label}</p>
        )}
        {link.note && (
          <p className="text-[13px] leading-snug text-gray-700">{link.note}</p>
        )}
        {link.time && <p className="text-[12px] text-gray-600">{link.time}</p>}
      </div>
    </div>
  );
}

function FollowUp({ followUp }: { followUp: QuizFollowUp }) {
  return (
    <div className="flex flex-col gap-2 rounded bg-honeydew px-3 py-2.5">
      <p className="text-[15px] leading-relaxed text-clover">{followUp.body}</p>
      {typeof followUp.coversDay === "number" && (
        <p className="text-[12px] font-semibold uppercase tracking-[0.12px] text-clover">
          More on Day {followUp.coversDay}
        </p>
      )}
      {followUp.link && <LinkItem link={followUp.link} />}
    </div>
  );
}

function PrintBlock({
  day,
  blockId,
  block,
  optional,
}: {
  day: number;
  blockId: string;
  block: Block;
  optional: boolean;
}) {
  switch (block.type) {
    case "summary":
      return (
        <Section eyebrow="Summary">
          <p className="text-[15px] leading-relaxed text-black">{block.text}</p>
          {block.plan && (
            <p className="text-[15px] leading-relaxed text-black">{block.plan}</p>
          )}
        </Section>
      );
    case "paragraph":
      return <p className="text-[15px] leading-relaxed text-black">{block.text}</p>;
    case "subheader":
      return (
        <h2 className="font-libre-caslon text-[22px] leading-tight text-black">
          {block.text}
        </h2>
      );
    case "numberedList":
      return (
        <Section eyebrow={block.title} lead={block.optionalText}>
          <ol className="flex flex-col gap-2.5">
            {block.items.map((item, i) => (
              <li key={i} className="pdf-keep flex items-start gap-2">
                <span className="w-4 shrink-0 text-[15px] font-bold leading-relaxed text-clover">
                  {i + 1}.
                </span>
                <p className="text-[15px] leading-relaxed text-black">
                  {item.heading && (
                    <span className="font-semibold">{item.heading}: </span>
                  )}
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
          {block.takeaway && <Takeaway>{block.takeaway}</Takeaway>}
        </Section>
      );
    case "talkingPoints":
      return (
        <Section eyebrow={block.title} lead={block.optionalText}>
          <div className="flex flex-col gap-3">
            {block.groups.map((g, gi) => (
              <div key={gi} className="pdf-keep flex flex-col gap-1">
                <p className="text-[15px] font-semibold text-black">{g.prompt}</p>
                <ul className="flex list-disc flex-col gap-1 pl-5">
                  {g.answers.map((a, ai) => (
                    <li key={ai} className="text-[15px] leading-relaxed text-black">
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>
      );
    case "gooeyBlobs":
      return (
        <Section eyebrow={block.title} lead={block.optionalText}>
          <ul className="flex list-disc flex-col gap-1.5 pl-5">
            {block.items.map((it, i) => (
              <li key={i} className="pdf-keep text-[15px] leading-relaxed text-black">
                {it.text}
              </li>
            ))}
          </ul>
          {block.takeaway && <Takeaway>{block.takeaway}</Takeaway>}
        </Section>
      );
    case "batterySort":
      return <PrintBatterySort day={day} blockId={blockId} block={block} />;
    case "spoonBudget":
      return <PrintSpoonBudget day={day} blockId={blockId} block={block} />;
    case "checklist":
      return <PrintChecklist day={day} blockId={blockId} block={block} />;
    case "formList":
      return <PrintFormList day={day} blockId={blockId} block={block} />;
    case "fillInExample":
      return <PrintFillInExample block={block} />;
    case "reactionsPhone":
      return <PrintReactions block={block} />;
    case "relevance":
      return <PrintRelevance day={day} />;
    case "resourceList":
      return (
        <Section eyebrow={block.title} lead={block.optionalText} optional={optional}>
          <div className="flex flex-col gap-3">
            {block.links.map((link, i) => (
              <LinkItem key={i} link={link} />
            ))}
          </div>
        </Section>
      );
    case "additionalReading":
      return (
        <Section eyebrow="Additional reading" optional={optional}>
          <div className="flex flex-col gap-3">
            {block.items.map((item, i) => (
              <LinkItem
                key={i}
                link={{
                  label: item.title,
                  category: item.category,
                  note: item.description,
                  time: item.time,
                  thumb: item.thumb,
                  url: item.url,
                }}
              />
            ))}
          </div>
        </Section>
      );
    case "featuredSession":
      return (
        <Section eyebrow={block.eyebrow ?? "Featured"}>
          <div className="pdf-keep flex flex-col gap-1.5 rounded bg-honeydew px-4 py-3">
            <p className="font-libre-caslon text-[20px] text-black">{block.title}</p>
            <p className="text-[15px] leading-relaxed text-black">{block.body}</p>
            {block.dateNote && (
              <p className="text-[15px] font-semibold text-black">{block.dateNote}</p>
            )}
            <a
              href={block.cta.url}
              className="text-[14px] font-semibold text-royal underline"
            >
              {block.cta.label} →
            </a>
          </div>
        </Section>
      );
    case "tip":
      return (
        <Section eyebrow={block.title ?? "Tip"}>
          <p className="text-[15px] leading-relaxed text-black">{block.text}</p>
        </Section>
      );
  }
}

function PrintChecklist({
  day,
  blockId,
  block,
}: {
  day: number;
  blockId: string;
  block: Extract<Block, { type: "checklist" }>;
}) {
  const state = useCourseState();
  const raw = state.answers[`${day}:${blockId}`] || "";
  const selectedIds = raw ? raw.split(",").filter(Boolean) : [];
  const otherText = state.answers[`${day}:${blockId}:other`] ?? "";
  const anySelected = selectedIds.length > 0;
  const otherSelected = block.options.some(
    (o) => o.freeText && selectedIds.includes(o.id),
  );

  return (
    <Section eyebrow={block.title} lead={block.optionalText} prominent>
      <ul className="flex flex-col gap-2.5">
        {block.options.map((opt) => {
          const active = selectedIds.includes(opt.id);
          const followUp = block.followUps.find((f) => f.optionId === opt.id);
          return (
            <li key={opt.id} className="pdf-keep flex flex-col gap-2">
              <div className="flex items-center gap-2">
                {active ? (
                  <Check className="size-4 shrink-0 text-clover" strokeWidth={3} />
                ) : (
                  <Square className="size-4 shrink-0 text-gray-400" />
                )}
                <span
                  className={cn(
                    "text-[15px]",
                    active ? "font-semibold text-black" : "text-gray-700",
                  )}
                >
                  {opt.label}
                </span>
              </div>
              {active && followUp && (
                <div className="pl-6">
                  <FollowUp followUp={followUp} />
                </div>
              )}
            </li>
          );
        })}
      </ul>
      {otherSelected && <AnswerField value={otherText} />}
      {!anySelected && (
        <p className="text-[13px] italic text-gray-500">No options selected.</p>
      )}
      {block.sharedFollowUp && anySelected && (
        <div className="flex flex-col gap-2 rounded bg-honeydew px-3 py-2.5">
          <p className="text-[15px] leading-relaxed text-clover">
            {block.sharedFollowUp.body}
          </p>
          {block.sharedFollowUp.link && <LinkItem link={block.sharedFollowUp.link} />}
        </div>
      )}
    </Section>
  );
}

function PrintBatterySort({
  day,
  blockId,
  block,
}: {
  day: number;
  blockId: string;
  block: Extract<Block, { type: "batterySort" }>;
}) {
  const state = useCourseState();
  let assign: Record<string, string> = {};
  try {
    assign = JSON.parse(state.answers[`${day}:${blockId}`] || "{}");
  } catch {
    assign = {};
  }
  const sorted = block.buckets.some((b) =>
    block.items.some((it) => assign[it.id] === b.id),
  );
  return (
    <Section eyebrow={block.title} lead={block.optionalText}>
      {sorted ? (
        <div className="flex flex-col gap-2.5">
          {block.buckets.map((b) => {
            const items = block.items.filter((it) => assign[it.id] === b.id);
            if (items.length === 0) return null;
            return (
              <div key={b.id} className="pdf-keep flex flex-col gap-1">
                <p className="text-[15px] font-semibold text-black">{b.label}</p>
                <ul className="flex list-disc flex-col gap-1 pl-5">
                  {items.map((it) => (
                    <li key={it.id} className="text-[15px] leading-relaxed text-black">
                      {it.label}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      ) : (
        <ul className="flex list-disc flex-col gap-1 pl-5">
          {block.items.map((it) => (
            <li key={it.id} className="text-[15px] leading-relaxed text-black">
              {it.label}
            </li>
          ))}
        </ul>
      )}
      {block.takeaway && <Takeaway>{block.takeaway}</Takeaway>}
    </Section>
  );
}

function PrintSpoonBudget({
  day,
  blockId,
  block,
}: {
  day: number;
  blockId: string;
  block: Extract<Block, { type: "spoonBudget" }>;
}) {
  const state = useCourseState();
  let selected: string[] = [];
  try {
    const raw = JSON.parse(state.answers[`${day}:${blockId}`] || "[]");
    if (Array.isArray(raw)) selected = raw;
  } catch {
    selected = [];
  }
  const spent = block.activities
    .filter((a) => selected.includes(a.id))
    .reduce((s, a) => s + a.cost, 0);
  return (
    <Section eyebrow={block.title} lead={block.optionalText}>
      <ul className="flex flex-col gap-2">
        {block.activities.map((a) => {
          const on = selected.includes(a.id);
          return (
            <li key={a.id} className="pdf-keep flex items-center gap-2">
              {on ? (
                <Check className="size-4 shrink-0 text-clover" strokeWidth={3} />
              ) : (
                <Square className="size-4 shrink-0 text-gray-400" />
              )}
              <span
                className={cn(
                  "text-[15px]",
                  on ? "font-semibold text-black" : "text-gray-700",
                )}
              >
                {a.label}
              </span>
              <span className="text-[13px] text-gray-500">
                · {a.cost} {a.cost === 1 ? "spoon" : "spoons"}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="text-[15px] font-semibold text-black">
        {spent} of {block.total} spoons spent
        {spent > block.total ? ` — ${spent - block.total} over` : ""}
      </p>
    </Section>
  );
}

function PrintFormList({
  day,
  blockId,
  block,
}: {
  day: number;
  blockId: string;
  block: Extract<Block, { type: "formList" }>;
}) {
  const state = useCourseState();
  const yourTurn = block.title.trim().toLowerCase() === "your turn";

  return (
    <Section eyebrow={block.title} lead={block.optionalText} prominent={yourTurn}>
      <div className="flex flex-col gap-3.5">
        {block.rows.map((row) => {
          const Icon = ICONS[row.icon];
          const value = state.answers[`${day}:${blockId}:${row.id}`] ?? "";
          return (
            <div key={row.id} className="pdf-keep flex flex-col gap-1.5">
              <div className="flex items-center gap-2.5">
                <Icon className="size-5 shrink-0 text-clover" />
                <div>
                  <p className="text-[15px] text-black">{row.prompt}</p>
                  {row.example && (
                    <p className="text-[13px] italic text-gray-600">{row.example}</p>
                  )}
                </div>
              </div>
              <AnswerField value={value} />
            </div>
          );
        })}
      </div>
      {block.takeaway && <Takeaway>{block.takeaway}</Takeaway>}
    </Section>
  );
}

function PrintFillInExample({
  block,
}: {
  block: Extract<Block, { type: "fillInExample" }>;
}) {
  return (
    <Section eyebrow={block.title} lead={block.optionalText}>
      <div className="flex flex-col gap-3">
        {block.examples.map((ex) => (
          <div key={ex.label} className="pdf-keep flex flex-col gap-1">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12px] text-gray-600">
              Example — {ex.label}
            </p>
            {block.frames.map((frame, i) => (
              <p key={i} className="text-[15px] leading-relaxed text-black">
                {frame}… <span className="font-semibold">{ex.values[i]}</span>
              </p>
            ))}
          </div>
        ))}
      </div>
      <p className="text-[13px] italic text-gray-600">
        These are examples. Your own answers are in "Your turn" below.
      </p>
      {block.takeaway && <Takeaway>{block.takeaway}</Takeaway>}
    </Section>
  );
}

function PrintReactions({
  block,
}: {
  block: Extract<Block, { type: "reactionsPhone" }>;
}) {
  // The lead ("Tap a contact…") is an on-screen instruction that makes no sense
  // in a static document, so it's dropped here.
  return (
    <Section eyebrow={block.title}>
      <div className="flex flex-col gap-3.5">
        {block.contacts.map((c, i) => (
          <div
            key={i}
            className="pdf-keep flex flex-col gap-1.5 border-l-2 border-gray-200 pl-3"
          >
            <p className="text-[15px] font-semibold text-black">
              {c.name}: <span className="font-normal italic">{c.reaction}</span>
            </p>
            <p className="text-[12px] font-semibold uppercase tracking-[0.12px] text-gray-600">
              A few things you could say
            </p>
            <ul className="flex list-disc flex-col gap-1 pl-5">
              {c.replies.map((reply, ri) => (
                <li key={ri} className="text-[15px] leading-relaxed text-royal">
                  {reply}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {block.takeaway && <Takeaway>{block.takeaway}</Takeaway>}
    </Section>
  );
}

function PrintRelevance({ day }: { day: number }) {
  const { relevance } = useCourseState();
  const value = relevance[day];
  return (
    <Section
      eyebrow="How relevant was today's content?"
      lead="1 is not at all relevant, 10 is very relevant."
    >
      <p className="text-[15px] text-black">
        {value ? (
          <>
            Your rating: <span className="font-semibold">{value} / 10</span>
          </>
        ) : (
          <span className="italic text-gray-500">Not rated.</span>
        )}
      </p>
    </Section>
  );
}
