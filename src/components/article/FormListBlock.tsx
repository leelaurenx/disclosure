import {
  BatteryMedium,
  Heart,
  Lock,
  Pencil,
  Scale,
  Share2,
  ShieldAlert,
  Speech,
  Target,
  UserRound,
  Users,
  Utensils,
  VenetianMask,
} from "lucide-react";
import type { Block, FormIcon } from "../../content/types";
import { setAnswer, useCourseState } from "../../store/useCourseState";
import {
  PrivacyNote,
  SectionCard,
  SectionHeading,
  TakeawayStrip,
} from "./primitives";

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

const INPUT_CLASS =
  "w-full rounded-md border-2 border-gray-200 bg-white px-2.5 py-2 text-base text-black placeholder:text-gray-700 focus:border-clover focus:outline-none";

// Figma "Form list": prompt text + seafoam icon badge + text input, per row.
export function FormListBlock({
  day,
  blockId,
  block,
  step,
}: {
  day: number;
  blockId: string;
  block: Extract<Block, { type: "formList" }>;
  step?: string;
}) {
  const state = useCourseState();
  const stacked = block.layout === "stacked";
  const yourTurn = block.title.trim().toLowerCase() === "your turn";

  return (
    <SectionCard border="sand">
      <SectionHeading
        title={block.title}
        optionalText={block.optionalText}
        step={step}
        prominent={yourTurn}
      />
      <div className="flex flex-col gap-4">
        {block.rows.map((row) => {
          const Icon = ICONS[row.icon];
          const key = `${day}:${blockId}:${row.id}`;
          const value = state.answers[key] ?? "";
          const onChange = (v: string) => setAnswer(day, `${blockId}:${row.id}`, v);
          const badge = (
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-seafoam text-white">
              <Icon className="size-5" />
            </span>
          );

          if (stacked) {
            return (
              <div key={row.id} className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  {badge}
                  <div className="flex-1">
                    <p className="text-base leading-[22px] text-black">
                      {row.prompt}
                    </p>
                    {row.example && (
                      <p className="mt-0.5 text-sm italic leading-5 text-gray-700">
                        {row.example}
                      </p>
                    )}
                  </div>
                </div>
                <textarea
                  rows={3}
                  className={`${INPUT_CLASS} resize-y`}
                  placeholder={row.placeholder ?? "Write here…"}
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                />
                <PrivacyNote />
              </div>
            );
          }

          return (
            <div
              key={row.id}
              className="flex flex-wrap items-center gap-2 sm:flex-nowrap"
            >
              <div className="min-w-0 flex-1">
                <p className="text-base leading-[22px] text-black">{row.prompt}</p>
                {row.example && (
                  <p className="mt-0.5 text-sm italic leading-5 text-gray-700">
                    {row.example}
                  </p>
                )}
              </div>
              {badge}
              <input
                className={`${INPUT_CLASS} h-10 basis-full sm:flex-1 sm:basis-0`}
                placeholder={row.placeholder ?? "Type your answer"}
                value={value}
                onChange={(e) => onChange(e.target.value)}
              />
            </div>
          );
        })}
      </div>
      {!stacked && <PrivacyNote text="Your answers are private to you." />}
      {block.takeaway && <TakeawayStrip>{block.takeaway}</TakeawayStrip>}
    </SectionCard>
  );
}
