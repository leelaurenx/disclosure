import * as React from "react";
import type { Block } from "../../content/types";
import { FormTextarea } from "../../ds/FormTextarea";
import { RadioButton } from "../../ds/RadioButton";
import { SectionCard, SectionHeading, TakeawayStrip } from "./primitives";

// "Fill in the blanks" example card: the DS Select (pill RadioButton) picks the
// topic, and each sentence frame's completion is shown in a DS form field
// (FormTextarea) in its disabled state — so the examples read as the exact
// fields the reader fills in "Your turn" below. Fields auto-size so nothing clips.
export function FillInExampleBlock({
  block,
  step,
}: {
  block: Extract<Block, { type: "fillInExample" }>;
  step?: string;
}) {
  const [active, setActive] = React.useState(block.examples[0].label);
  const example =
    block.examples.find((ex) => ex.label === active) ?? block.examples[0];
  const refs = React.useRef<(HTMLTextAreaElement | null)[]>([]);

  React.useLayoutEffect(() => {
    refs.current.forEach((el) => {
      if (!el) return;
      el.style.height = "auto";
      el.style.height = `${el.scrollHeight}px`;
    });
  }, [active]);

  return (
    <SectionCard border="sand">
      <SectionHeading
        title={block.title}
        optionalText={block.optionalText}
        step={step}
      />

      <div className="flex flex-col gap-1.5">
        <span className="text-sm font-semibold text-gray-800">
          See an example
        </span>
        <RadioButton
          size="sm"
          value={active}
          onValueChange={setActive}
          options={block.examples.map((ex) => ({
            value: ex.label,
            label: ex.label,
          }))}
        />
      </div>

      <div className="flex flex-col gap-4">
        {block.frames.map((frame, i) => (
          <div key={i} className="flex flex-col gap-1.5">
            <span className="text-base text-black">{frame}…</span>
            <FormTextarea
              ref={(el) => {
                refs.current[i] = el;
              }}
              value={example.values[i]}
              disabled
              readOnly
              rows={1}
              className="min-h-0 overflow-hidden disabled:cursor-not-allowed disabled:border-gray-100 disabled:bg-gray-100 disabled:text-black"
            />
          </div>
        ))}
      </div>

      <p className="text-sm italic text-gray-700">
        This is an example. Write your own below.
      </p>
      {block.takeaway && <TakeawayStrip>{block.takeaway}</TakeawayStrip>}
    </SectionCard>
  );
}
