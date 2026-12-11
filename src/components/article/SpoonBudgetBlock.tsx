import * as React from "react";
import type { Block } from "../../content/types";
import { setAnswer, useCourseState } from "../../store/useCourseState";
import { SectionCard, SectionHeading } from "./primitives";
import "./interactive.css";

// "Spoon theory" budget: start with a set number of spoons, tap what's on your
// day, and watch them deplete. Overspend and the extra spoons turn coral. The
// activity toggles are Prosper Select Buttons. Selection is saved per block.

const SPOON_SVG =
  '<svg viewBox="0 0 22 40"><ellipse class="bowl" cx="11" cy="9" rx="8" ry="9"/>' +
  '<line class="stem" x1="11" y1="17" x2="11" y2="38" stroke-width="3.2" stroke-linecap="round"/></svg>';

export function SpoonBudgetBlock({
  day,
  blockId,
  block,
  step,
}: {
  day: number;
  blockId: string;
  block: Extract<Block, { type: "spoonBudget" }>;
  step?: string;
}) {
  const trayRef = React.useRef<HTMLDivElement>(null);
  const actsRef = React.useRef<HTMLDivElement>(null);
  const key = `${day}:${blockId}`;
  const state = useCourseState();
  const initialRef = React.useRef(state.answers[key]);

  React.useEffect(() => {
    const tray = trayRef.current;
    const actsEl = actsRef.current;
    if (!tray || !actsEl) return;

    const total = block.total;
    const activities = block.activities;
    const leans = activities
      .flatMap((a) => Array(a.cost).fill(0))
      .concat(Array(total).fill(0))
      .map(() => (Math.random() * 28 - 14).toFixed(1));

    const selected = new Set<string>();
    try {
      const saved = initialRef.current ? JSON.parse(initialRef.current) : [];
      if (Array.isArray(saved)) saved.forEach((id: string) => selected.add(id));
    } catch {
      /* ignore malformed saved state */
    }

    const costOf = () =>
      activities
        .filter((a) => selected.has(a.id))
        .reduce((s, a) => s + a.cost, 0);

    function renderSpoons() {
      const cost = costOf();
      tray!.innerHTML = "";
      const n = Math.max(total, cost);
      for (let i = 0; i < n; i++) {
        const sp = document.createElement("div");
        sp.className = "ix-spoon";
        sp.innerHTML = SPOON_SVG;
        sp.style.setProperty("--lean", (leans[i] ?? "0") + "deg");
        if (i < cost) sp.classList.add("ix-spent");
        if (i >= total) sp.classList.add("ix-over");
        tray!.appendChild(sp);
      }
    }

    function renderActs() {
      actsEl!.innerHTML = "";
      activities.forEach((a) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "ix-act" + (selected.has(a.id) ? " ix-on" : "");
        b.setAttribute("aria-pressed", String(selected.has(a.id)));
        const label = document.createElement("span");
        label.textContent = a.label;
        const cost = document.createElement("span");
        cost.className = "ix-cost";
        cost.textContent = a.cost + (a.cost === 1 ? " spoon" : " spoons");
        b.append(label, cost);
        b.addEventListener("click", () => {
          if (selected.has(a.id)) selected.delete(a.id);
          else selected.add(a.id);
          setAnswer(day, blockId, JSON.stringify([...selected]));
          renderActs();
          renderSpoons();
        });
        actsEl!.appendChild(b);
      });
    }

    renderActs();
    renderSpoons();
  }, [block, day, blockId]);

  return (
    <SectionCard>
      <SectionHeading
        title={block.title}
        optionalText={block.optionalText}
        step={step}
      />
      <div className="ix-spoon-tray" ref={trayRef} />
      <div className="ix-acts" ref={actsRef} />
    </SectionCard>
  );
}
