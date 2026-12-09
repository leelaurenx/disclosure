import type { Block } from "../../content/types";
import { ChecklistBlock } from "./ChecklistBlock";
import { FillInExampleBlock } from "./FillInExampleBlock";
import { FormListBlock } from "./FormListBlock";
import { ResourceListBlock } from "./ResourceListBlock";
import { TalkingPointsBlock } from "./TalkingPointsBlock";
import {
  AdditionalReadingBlock,
  NumberedListBlock,
  ParagraphBlock,
  SourcesBlock,
  SubheaderBlock,
  SummaryBlock,
  TipBlock,
} from "./StaticBlocks";

export function ArticleRenderer({ day, blocks }: { day: number; blocks: Block[] }) {
  return (
    <div className="flex flex-col gap-4">
      {blocks.map((block, i) => {
        const blockId = `b${i}`;
        switch (block.type) {
          case "summary":
            return <SummaryBlock key={i} text={block.text} />;
          case "paragraph":
            return <ParagraphBlock key={i} text={block.text} />;
          case "subheader":
            return <SubheaderBlock key={i} text={block.text} />;
          case "numberedList":
            return <NumberedListBlock key={i} block={block} />;
          case "checklist":
            return (
              <ChecklistBlock key={i} day={day} blockId={blockId} block={block} />
            );
          case "formList":
            return (
              <FormListBlock key={i} day={day} blockId={blockId} block={block} />
            );
          case "fillInExample":
            return <FillInExampleBlock key={i} block={block} />;
          case "talkingPoints":
            return <TalkingPointsBlock key={i} block={block} />;
          case "resourceList":
            return <ResourceListBlock key={i} block={block} />;
          case "tip":
            return <TipBlock key={i} title={block.title} text={block.text} />;
          case "additionalReading":
            return <AdditionalReadingBlock key={i} block={block} />;
          case "sources":
            return <SourcesBlock key={i} title={block.title} items={block.items} />;
        }
      })}
    </div>
  );
}
