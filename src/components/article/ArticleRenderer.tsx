import type { Block } from "../../content/types";
import { ChecklistBlock } from "./ChecklistBlock";
import { FeaturedSessionBlock } from "./FeaturedSessionBlock";
import { FillInExampleBlock } from "./FillInExampleBlock";
import { FormListBlock } from "./FormListBlock";
import { ReactionsPhoneBlock } from "./ReactionsPhoneBlock";
import { RelevanceRating } from "./RelevanceRating";
import { ResourceListBlock } from "./ResourceListBlock";
import { TalkingPointsBlock } from "./TalkingPointsBlock";
import {
  AdditionalReadingBlock,
  NumberedListBlock,
  ParagraphBlock,
  SubheaderBlock,
  SummaryBlock,
  TipBlock,
} from "./StaticBlocks";

// Cards that read as the day's sequence get a numbered "Step N" label.
const CORE = new Set([
  "numberedList",
  "formList",
  "fillInExample",
  "talkingPoints",
  "reactionsPhone",
  "checklist",
  "relevance",
]);
// Resource lists come after the numbered steps, labeled "Optional".
const OPTIONAL = new Set(["resourceList", "additionalReading"]);

export function ArticleRenderer({ day, blocks }: { day: number; blocks: Block[] }) {
  let step = 0;
  return (
    <div className="flex flex-col gap-4">
      {blocks.map((block, i) => {
        const blockId = `b${i}`;
        const label = CORE.has(block.type)
          ? `Step ${++step}`
          : OPTIONAL.has(block.type)
            ? "Optional"
            : undefined;
        switch (block.type) {
          case "summary":
            return <SummaryBlock key={i} text={block.text} plan={block.plan} />;
          case "paragraph":
            return <ParagraphBlock key={i} text={block.text} />;
          case "subheader":
            return <SubheaderBlock key={i} text={block.text} />;
          case "numberedList":
            return <NumberedListBlock key={i} block={block} step={label} />;
          case "checklist":
            return (
              <ChecklistBlock
                key={i}
                day={day}
                blockId={blockId}
                block={block}
                step={label}
              />
            );
          case "formList":
            return (
              <FormListBlock
                key={i}
                day={day}
                blockId={blockId}
                block={block}
                step={label}
              />
            );
          case "fillInExample":
            return <FillInExampleBlock key={i} block={block} step={label} />;
          case "talkingPoints":
            return <TalkingPointsBlock key={i} block={block} step={label} />;
          case "reactionsPhone":
            return <ReactionsPhoneBlock key={i} block={block} step={label} />;
          case "resourceList":
            return <ResourceListBlock key={i} block={block} step={label} />;
          case "featuredSession":
            return <FeaturedSessionBlock key={i} block={block} />;
          case "relevance":
            return <RelevanceRating key={i} day={day} step={label} />;
          case "tip":
            return <TipBlock key={i} title={block.title} text={block.text} />;
          case "additionalReading":
            return <AdditionalReadingBlock key={i} block={block} step={label} />;
        }
      })}
    </div>
  );
}
