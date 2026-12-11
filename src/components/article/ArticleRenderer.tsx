import type { Block } from "../../content/types";
import { BatterySortBlock } from "./BatterySortBlock";
import { ChecklistBlock } from "./ChecklistBlock";
import { FeaturedSessionBlock } from "./FeaturedSessionBlock";
import { GooeyBlobsBlock } from "./GooeyBlobsBlock";
import { SpoonBudgetBlock } from "./SpoonBudgetBlock";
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

// Resource lists come after the core cards, labeled "Optional". The core cards
// keep only their own unique headings (no "Step N" eyebrow).
const OPTIONAL = new Set(["resourceList", "additionalReading"]);

export function ArticleRenderer({ day, blocks }: { day: number; blocks: Block[] }) {
  return (
    <div className="flex flex-col gap-4">
      {blocks.map((block, i) => {
        const blockId = `b${i}`;
        const label = OPTIONAL.has(block.type) ? "Optional" : undefined;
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
          case "gooeyBlobs":
            return <GooeyBlobsBlock key={i} block={block} step={label} />;
          case "batterySort":
            return (
              <BatterySortBlock
                key={i}
                day={day}
                blockId={blockId}
                block={block}
                step={label}
              />
            );
          case "spoonBudget":
            return (
              <SpoonBudgetBlock
                key={i}
                day={day}
                blockId={blockId}
                block={block}
                step={label}
              />
            );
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
