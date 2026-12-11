import * as React from "react";
import type { Block } from "../../content/types";
import { SectionCard, SectionHeading, TakeawayStrip } from "./primitives";
import "./interactive.css";

// Six signs of burnout as soft, gooey blobs the reader can drag around. Blobs
// merge like liquid where they meet (SVG goo filter) and squash where they press
// together, keeping their volume — a low-stakes, tactile way to sit with the list.
// Positions are exploratory and not persisted.

const BLOB_COLORS = [
  { bg: "#45AD8C", fg: "#ffffff" }, // grass
  { bg: "#D0D66C", fg: "#0D584B" }, // lime
  { bg: "#1D5FE2", fg: "#ffffff" }, // royal
  { bg: "#EBA12F", fg: "#3a2a12" }, // carrot
  { bg: "#F05454", fg: "#ffffff" }, // coral
  { bg: "#1B7867", fg: "#ffffff" }, // clover
];

type Pair = { blob: HTMLDivElement; lab: HTMLDivElement; grabbed: boolean };

export function GooeyBlobsBlock({
  block,
  step,
}: {
  block: Extract<Block, { type: "gooeyBlobs" }>;
  step?: string;
}) {
  const canvasRef = React.useRef<HTMLDivElement>(null);
  const blobLayerRef = React.useRef<HTMLDivElement>(null);
  const labelLayerRef = React.useRef<HTMLDivElement>(null);
  const items = block.items;

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const blobLayer = blobLayerRef.current;
    const labelLayer = labelLayerRef.current;
    if (!canvas || !blobLayer || !labelLayer) return;

    const SIZE = 184;
    const pairs: Pair[] = [];
    let z = 10;
    let raf = 0;

    function attachDrag(p: Pair) {
      const { lab, blob } = p;
      lab.addEventListener("pointerdown", (e: PointerEvent) => {
        e.preventDefault();
        lab.setPointerCapture(e.pointerId);
        lab.classList.add("ix-grabbed");
        p.grabbed = true;
        lab.style.zIndex = String(++z);
        const cr = canvas!.getBoundingClientRect();
        const sr = lab.getBoundingClientRect();
        const ox = e.clientX - sr.left;
        const oy = e.clientY - sr.top;
        const move = (ev: PointerEvent) => {
          let nx = ev.clientX - cr.left - ox;
          let ny = ev.clientY - cr.top - oy;
          nx = Math.max(-24, Math.min(nx, canvas!.clientWidth - SIZE + 24));
          ny = Math.max(-24, Math.min(ny, canvas!.clientHeight - SIZE + 24));
          lab.style.left = nx + "px";
          lab.style.top = ny + "px";
          blob.style.left = nx + "px";
          blob.style.top = ny + "px";
        };
        const up = () => {
          lab.classList.remove("ix-grabbed");
          p.grabbed = false;
          lab.removeEventListener("pointermove", move);
          lab.removeEventListener("pointerup", up);
        };
        lab.addEventListener("pointermove", move);
        lab.addEventListener("pointerup", up);
      });
    }

    function layout() {
      blobLayer!.innerHTML = "";
      labelLayer!.innerHTML = "";
      pairs.length = 0;
      const w = canvas!.clientWidth || 880;
      const h = canvas!.clientHeight || 480;
      const cols = 3;
      const rows = Math.ceil(items.length / cols);
      const gapx = Math.max(16, (w - cols * SIZE) / (cols + 1));
      const gapy = Math.max(16, (h - rows * SIZE) / (rows + 1));
      items.forEach((it, i) => {
        const col = BLOB_COLORS[i % BLOB_COLORS.length];
        const c = i % cols;
        const r = Math.floor(i / cols);
        const x = gapx + c * (SIZE + gapx);
        const y = gapy + r * (SIZE + gapy);
        const blob = document.createElement("div");
        blob.className = "ix-blob";
        blob.style.background = col.bg;
        blob.style.left = x + "px";
        blob.style.top = y + "px";
        blob.style.animationDelay = -i * 1.4 + "s";
        blobLayer!.appendChild(blob);
        const lab = document.createElement("div");
        lab.className = "ix-blabel";
        lab.textContent = it.text;
        lab.style.color = col.fg;
        lab.style.left = x + "px";
        lab.style.top = y + "px";
        const p: Pair = { blob, lab, grabbed: false };
        attachDrag(p);
        pairs.push(p);
        labelLayer!.appendChild(lab);
      });
    }

    // Beanbag squash: deform each blob where it presses against neighbours,
    // compressing along the contact normal and bulging perpendicular (volume kept).
    function squashLoop() {
      const r = SIZE / 2;
      const cs = pairs.map((p) => ({
        p,
        x: parseFloat(p.blob.style.left) + r,
        y: parseFloat(p.blob.style.top) + r,
      }));
      cs.forEach((a, i) => {
        let dx = 0;
        let dy = 0;
        let mag = 0;
        cs.forEach((b, j) => {
          if (i === j) return;
          const vx = a.x - b.x;
          const vy = a.y - b.y;
          const d = Math.hypot(vx, vy) || 0.001;
          const ov = 2 * r - d;
          if (ov > 0) {
            dx += (vx / d) * ov;
            dy += (vy / d) * ov;
            mag += ov;
          }
        });
        let t = "";
        if (mag > 0.5) {
          const th = (Math.atan2(dy, dx) * 180) / Math.PI;
          const k = Math.min(0.26, (mag / (2 * r)) * 0.6);
          t = `rotate(${th.toFixed(1)}deg) scale(${(1 - k).toFixed(3)},${(
            1 + k
          ).toFixed(3)}) rotate(${(-th).toFixed(1)}deg)`;
        }
        a.p.blob.style.transform = t + (a.p.grabbed ? " scale(1.05)" : "");
      });
      raf = requestAnimationFrame(squashLoop);
    }

    layout();
    raf = requestAnimationFrame(squashLoop);
    const onResize = () => layout();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [items]);

  return (
    <SectionCard>
      <SectionHeading
        title={block.title}
        optionalText={block.optionalText}
        step={step}
      />
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <filter id="ix-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>
      <div className="ix-canvas" ref={canvasRef}>
        <div className="ix-blobLayer" ref={blobLayerRef} />
        <div className="ix-labelLayer" ref={labelLayerRef} />
      </div>
      {block.takeaway && <TakeawayStrip>{block.takeaway}</TakeawayStrip>}
    </SectionCard>
  );
}
