import { ArrowUpRight, Clock } from "lucide-react";
import type { Block, ResourceLink } from "../../content/types";
import { SectionCard, SectionHeading } from "./primitives";

function ResourceRow({ link }: { link: ResourceLink }) {
  if (link.comingSoon || !link.url) {
    // No public URL yet — render as a muted, non-interactive row.
    return (
      <div className="flex items-start gap-2 rounded-lg border border-dashed border-gray-300 bg-gray-50 p-3">
        <span className="min-w-0">
          <span className="flex items-center gap-1.5 font-semibold text-gray-700">
            {link.label}
            <span className="inline-flex items-center gap-1 rounded-full bg-gray-200 px-2 py-0.5 text-xs font-semibold uppercase tracking-[0.12px] text-gray-700">
              <Clock className="size-3" /> Coming soon
            </span>
          </span>
          {link.note && (
            <span className="mt-0.5 block text-sm text-gray-700">{link.note}</span>
          )}
        </span>
      </div>
    );
  }
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noreferrer"
      className="flex items-start gap-2 rounded-lg border border-clover/30 bg-white p-3 transition-colors hover:border-clover"
    >
      <span className="min-w-0">
        <span className="flex items-center gap-1 font-semibold text-royal underline underline-offset-2">
          {link.label}
          <ArrowUpRight className="size-3.5 shrink-0" />
        </span>
        {link.note && (
          <span className="mt-0.5 block text-sm text-gray-700">{link.note}</span>
        )}
      </span>
    </a>
  );
}

export function ResourceListBlock({
  block,
}: {
  block: Extract<Block, { type: "resourceList" }>;
}) {
  return (
    <SectionCard border="sand">
      <SectionHeading title={block.title} optionalText={block.optionalText} />
      <div className="flex flex-col gap-2.5">
        {block.links.map((link, i) => (
          <ResourceRow key={i} link={link} />
        ))}
      </div>
    </SectionCard>
  );
}
