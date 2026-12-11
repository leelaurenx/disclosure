import * as React from "react";
import { createRoot } from "react-dom/client";
// html2pdf ships no types; the bundle includes jsPDF + html2canvas.
// @ts-expect-error no type declarations
import html2pdf from "html2pdf.js/dist/html2pdf.bundle.min.js";
import { PrintArticle } from "../components/print/PrintArticle";
import type { Course } from "../content/courses";

function PdfDoc({ course, days }: { course: Course; days: number[] }) {
  return (
    <div
      className="pdf-export font-figtree"
      style={{ width: 720, background: "#fff", color: "#000", padding: 24 }}
    >
      {days.map((d, i) => (
        <React.Fragment key={d}>
          {i > 0 && <div className="html2pdf__page-break" />}
          <PrintArticle course={course} day={d} />
        </React.Fragment>
      ))}
    </div>
  );
}

async function waitForImages(root: HTMLElement) {
  const imgs = Array.from(root.querySelectorAll("img"));
  await Promise.all(
    imgs.map((img) =>
      img.complete && img.naturalWidth > 0
        ? Promise.resolve()
        : new Promise<void>((res) => {
            img.addEventListener("load", () => res(), { once: true });
            img.addEventListener("error", () => res(), { once: true });
          }),
    ),
  );
}

// Render the days off-screen and return a configured html2pdf worker plus a
// cleanup fn. Shared by the download and the (dev-only) data-URI builders.
async function buildWorker(course: Course, days: number[], filename: string) {
  const host = document.createElement("div");
  host.style.position = "fixed";
  host.style.left = "-10000px";
  host.style.top = "0";
  host.style.zIndex = "-1";
  document.body.appendChild(host);

  const root = createRoot(host);
  root.render(<PdfDoc course={course} days={days} />);

  // Let React paint, then wait for fonts and images before the capture.
  await new Promise((r) => requestAnimationFrame(() => r(null)));
  try {
    await (document as unknown as { fonts?: { ready: Promise<unknown> } })
      .fonts?.ready;
  } catch {
    /* fonts API unavailable — carry on */
  }
  await waitForImages(host);
  // Background-image thumbnails have no load event; give them a moment.
  await new Promise((r) => setTimeout(r, 350));

  const target = host.firstElementChild as HTMLElement;
  const worker = html2pdf()
    .set({
      margin: [10, 10, 10, 10],
      filename,
      // Overlay real clickable link annotations on the rasterised pages so the
      // blue links in the PDF are tappable.
      enableLinks: true,
      image: { type: "jpeg", quality: 0.95 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
        logging: false,
        width: 720,
        windowWidth: 720,
      },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      pagebreak: { mode: ["css", "legacy"], avoid: ".pdf-keep" },
    })
    .from(target);

  const cleanup = () => {
    root.unmount();
    host.remove();
  };
  return { worker, cleanup };
}

/**
 * Build a PDF of one or more days entirely in the browser and download it as a
 * file — no preview window, no upload. The content is rendered off-screen from
 * this device's saved answers, rasterised, and saved straight to the file. All
 * data stays local.
 */
export async function downloadDaysPdf(
  course: Course,
  days: number[],
  filename: string,
) {
  const { worker, cleanup } = await buildWorker(course, days, filename);
  try {
    await worker.save();
  } finally {
    cleanup();
  }
}
