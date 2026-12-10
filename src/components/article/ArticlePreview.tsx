import { Clock } from "lucide-react";
import { asset } from "../../lib/asset";
import { cn } from "../../lib/cn";

export type ArticlePreviewProps = {
  title: string;
  url?: string;
  category?: string;
  description?: string;
  time?: string;
  /** When provided, an 84px thumbnail is shown at the start of the card. */
  thumb?: string;
  /**
   * Exact text of a heading/passage on the linked page. When set, the href gets
   * a text-fragment directive so the browser scrolls to and highlights it.
   */
  anchorText?: string;
  /** Renders a muted, non-interactive "Coming soon" card. */
  comingSoon?: boolean;
  className?: string;
};

/**
 * Append a URL text fragment (`#:~:text=…`) so supported browsers deep-link to
 * an exact passage on the target page. The directive must be the last thing in
 * the fragment; we assume these resource URLs have no existing hash.
 */
export function withTextFragment(url: string, anchorText?: string): string {
  if (!anchorText) return url;
  return `${url}#:~:text=${encodeURIComponent(anchorText)}`;
}

/**
 * The shared article-preview card used by the Additional reading section, the
 * "Go further" resource lists, and the inline reveal links. Pass a `thumb` for
 * the thumbnail variant; omit it for the no-thumbnail variant.
 */
export function ArticlePreview({
  title,
  url,
  category,
  description,
  time,
  thumb,
  anchorText,
  comingSoon,
  className,
}: ArticlePreviewProps) {
  const interactive = !!url && !comingSoon;
  return (
    <a
      href={url ? withTextFragment(url, anchorText) : "#"}
      target={interactive ? "_blank" : undefined}
      rel={interactive ? "noreferrer" : undefined}
      onClick={(e) => !interactive && e.preventDefault()}
      className={cn(
        "flex gap-6 rounded-xl border p-4 transition-colors",
        comingSoon
          ? "cursor-default border-dashed border-gray-300 bg-gray-50"
          : "border-gray-200 bg-white hover:border-gray-400 hover:bg-gray-50",
        className,
      )}
    >
      {thumb && (
        <div
          className="size-[84px] shrink-0 rounded-md bg-cover bg-center"
          style={{ backgroundImage: `url(${asset(thumb)})` }}
        />
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {category && (
          <p className="text-base font-semibold uppercase leading-[1.2] tracking-[0.16px] text-clover">
            {category}
          </p>
        )}
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-base font-semibold leading-[22px]">
          <span className={cn("min-w-0", comingSoon ? "text-gray-700" : "text-black")}>
            {title}
          </span>
          {comingSoon && (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gray-200 px-2 py-0.5 text-xs font-semibold uppercase tracking-[0.12px] text-gray-700">
              <Clock className="size-3" /> Coming soon
            </span>
          )}
        </p>
        {description && (
          <p
            className={cn(
              "text-sm leading-[18px]",
              comingSoon ? "text-gray-700" : "text-gray-800",
              thumb && "line-clamp-2",
            )}
          >
            {description}
          </p>
        )}
        {time && (
          <span className="mt-1 flex items-center gap-1 text-sm text-gray-700">
            <Clock className="size-4" />
            {time}
          </span>
        )}
      </div>
    </a>
  );
}
