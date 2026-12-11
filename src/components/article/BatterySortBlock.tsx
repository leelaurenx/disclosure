import * as React from "react";
import type { Block } from "../../content/types";
import { setAnswer, useCourseState } from "../../store/useCourseState";
import { SectionCard, SectionHeading, TakeawayStrip } from "./primitives";
import "./interactive.css";

// Sort "what drains me" chips into three colour-coded batteries by how much they
// take out of you. Chips are Prosper Select Buttons; batteries fill and the
// stacked chips shrink to fit as they pile up. Assignment is saved per block.

const TONE_CLASS: Record<string, string> = {
  low: "ix-b-low",
  mid: "ix-b-mid",
  high: "ix-b-high",
};

export function BatterySortBlock({
  day,
  blockId,
  block,
  step,
}: {
  day: number;
  blockId: string;
  block: Extract<Block, { type: "batterySort" }>;
  step?: string;
}) {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const key = `${day}:${blockId}`;
  const state = useCourseState();
  const initialRef = React.useRef(state.answers[key]);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    // assignment: itemId -> bucketId | "pool"
    const assign: Record<string, string> = {};
    try {
      const saved = initialRef.current ? JSON.parse(initialRef.current) : {};
      if (saved && typeof saved === "object")
        Object.assign(assign, saved as Record<string, string>);
    } catch {
      /* ignore malformed saved state */
    }

    const containers = () =>
      Array.from(root.querySelectorAll<HTMLElement>("[data-bucket]"));

    function persist() {
      setAnswer(day, blockId, JSON.stringify(assign));
    }

    function updateFills() {
      root!.querySelectorAll<HTMLElement>(".ix-cell").forEach((cell) => {
        const stack = cell.querySelector<HTMLElement>(".ix-stack")!;
        const n = stack.children.length;
        cell.querySelector<HTMLElement>(".ix-fill")!.style.height =
          Math.min(100, n * 20) + "%";
        const levels = ["ix-c1", "ix-c2", "ix-c3"];
        stack.classList.remove(...levels);
        for (const lv of levels) {
          if (stack.scrollHeight <= cell.clientHeight) break;
          stack.classList.add(lv);
        }
      });
    }

    function hit(x: number, y: number): HTMLElement | null {
      for (const c of containers()) {
        const r = c.getBoundingClientRect();
        if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return c;
      }
      return null;
    }

    function attachDrag(chip: HTMLElement, itemId: string) {
      chip.addEventListener("pointerdown", (e: PointerEvent) => {
        e.preventDefault();
        const rect = chip.getBoundingClientRect();
        const ghost = chip.cloneNode(true) as HTMLElement;
        ghost.classList.add("ix-sel-float");
        ghost.classList.remove("ix-dragging");
        ghost.style.width = rect.width + "px";
        document.body.appendChild(ghost);
        chip.classList.add("ix-dragging");
        const ox = e.clientX - rect.left;
        const oy = e.clientY - rect.top;
        const move = (ev: PointerEvent) => {
          ghost.style.left = ev.clientX - ox + "px";
          ghost.style.top = ev.clientY - oy + "px";
          const tgt = hit(ev.clientX, ev.clientY);
          containers().forEach((c) => c.classList.toggle("ix-hover", c === tgt));
        };
        const up = (ev: PointerEvent) => {
          document.removeEventListener("pointermove", move);
          document.removeEventListener("pointerup", up);
          ghost.remove();
          chip.classList.remove("ix-dragging");
          containers().forEach((c) => c.classList.remove("ix-hover"));
          const tgt = hit(ev.clientX, ev.clientY);
          if (tgt) {
            const bucket = tgt.getAttribute("data-bucket")!;
            const dest = tgt.matches(".ix-cell")
              ? tgt.querySelector<HTMLElement>(".ix-stack")!
              : tgt;
            dest.appendChild(chip);
            assign[itemId] = bucket;
            persist();
            updateFills();
          }
        };
        ghost.style.left = rect.left + "px";
        ghost.style.top = rect.top + "px";
        document.addEventListener("pointermove", move);
        document.addEventListener("pointerup", up);
      });
    }

    // clear any prior render (StrictMode re-runs effects; avoid duplicates)
    containers().forEach((c) => {
      const stack = c.matches(".ix-cell")
        ? c.querySelector<HTMLElement>(".ix-stack")
        : c;
      if (stack) stack.innerHTML = "";
    });

    // place each item into its saved bucket (or the pool)
    block.items.forEach((item) => {
      const chip = document.createElement("div");
      chip.className = "ix-sel";
      chip.textContent = item.label;
      attachDrag(chip, item.id);
      const bucket = assign[item.id] ?? "pool";
      const container = root.querySelector<HTMLElement>(
        `[data-bucket="${bucket}"]`,
      );
      const dest =
        container && container.matches(".ix-cell")
          ? container.querySelector<HTMLElement>(".ix-stack")!
          : container ?? root.querySelector<HTMLElement>('[data-bucket="pool"]')!;
      dest.appendChild(chip);
    });
    updateFills();

    return () => {
      containers().forEach((c) => {
        const stack = c.matches(".ix-cell")
          ? c.querySelector<HTMLElement>(".ix-stack")
          : c;
        if (stack) stack.innerHTML = "";
      });
    };
  }, [block, day, blockId]);

  return (
    <SectionCard>
      <SectionHeading
        title={block.title}
        optionalText={block.optionalText}
        step={step}
      />
      <div ref={rootRef}>
        <div className="ix-batteries">
          {block.buckets.map((b) => (
            <div key={b.id} className={`ix-battery ${TONE_CLASS[b.tone] ?? ""}`}>
              <div className="ix-cap" />
              <div className="ix-cell" data-bucket={b.id}>
                <div className="ix-fill" />
                <div className="ix-stack" />
              </div>
              <div className="ix-blabel2">
                <div className="ix-t">{b.label}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="ix-pool" data-bucket="pool" />
      </div>
      {block.takeaway && <TakeawayStrip>{block.takeaway}</TakeawayStrip>}
    </SectionCard>
  );
}
