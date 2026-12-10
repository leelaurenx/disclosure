import type { Block } from "../../content/types";
import { ArticlePreview } from "./ArticlePreview";
import { SectionCard, SectionHeading } from "./primitives";

export function ResourceListBlock({
  block,
  step,
}: {
  block: Extract<Block, { type: "resourceList" }>;
  step?: string;
}) {
  return (
    <SectionCard border="sand">
      <SectionHeading
        title={block.title}
        optionalText={block.optionalText}
        step={step}
      />
      <div className="flex flex-col gap-2.5">
        {block.links.map((link, i) => (
          <ArticlePreview
            key={i}
            title={link.label}
            url={link.url}
            description={link.note}
            category={link.category}
            time={link.time}
            thumb={link.thumb}
            anchorText={link.anchorText}
            comingSoon={link.comingSoon}
          />
        ))}
      </div>
    </SectionCard>
  );
}
