import type { Block } from "../../content/types";
import { SectionCard, SectionHeading } from "./primitives";

// Figma "Talking points": palomino prompt bubble on the left, seafoam answer
// bubbles on the right, each with a little tail.
export function TalkingPointsBlock({
  block,
  step,
}: {
  block: Extract<Block, { type: "talkingPoints" }>;
  step?: string;
}) {
  return (
    <SectionCard border="sand">
      <SectionHeading
        title={block.title}
        optionalText={block.optionalText}
        step={step}
      />
      <div className="flex flex-col gap-5">
        {block.groups.map((group, gi) => (
          <div key={gi} className="flex flex-col gap-2">
            {/* Prompt bubble (left) */}
            <div className="flex flex-col items-start">
              <div className="rounded-[20px] bg-palomino px-4 py-2 text-base font-semibold leading-[22px] text-white">
                {group.prompt}
              </div>
              <div className="ml-6 size-0 border-l-[10px] border-t-[9px] border-l-transparent border-t-palomino" />
            </div>
            {/* Answer bubbles (right) */}
            {group.answers.map((answer, ai) => (
              <div key={ai} className="flex flex-col items-end pl-8">
                <div className="max-w-[621px] rounded-[20px] bg-seafoam px-4 py-2 text-base font-semibold leading-[22px] text-white">
                  {answer}
                </div>
                <div className="mr-6 size-0 border-r-[10px] border-t-[9px] border-r-transparent border-t-seafoam" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </SectionCard>
  );
}
