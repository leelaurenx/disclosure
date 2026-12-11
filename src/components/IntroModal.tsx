import * as React from "react";
import { X } from "lucide-react";
import { useCourse } from "../content/CourseContext";
import { Button } from "../ds/Button";

// The course-intro pop-up. Controlled by the course layout: it auto-opens once
// on a reader's first visit, and can be reopened anytime from the header's
// "About this course" button. Rendering it means it's open; `onClose` dismisses
// it (via Continue, the X, Escape, or a click outside).
export function IntroModal({ onClose }: { onClose: () => void }) {
  const course = useCourse();
  const intro = course.intro;

  React.useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    // Prevent the page behind the modal from scrolling while it's open.
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="intro-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full text-gray-700 transition-colors hover:bg-gray-100"
        >
          <X className="size-5" />
        </button>

        <h2
          id="intro-modal-title"
          className="pr-8 font-libre-caslon text-[28px] leading-tight text-black"
        >
          {intro.title}
        </h2>

        <div className="mt-4 flex flex-col gap-3">
          {intro.paragraphs.map((p, i) => (
            <p key={i} className="text-base leading-[22px] text-black">
              {p}
            </p>
          ))}
          <div className="rounded-lg bg-honeydew p-4">
            <p className="text-sm leading-5 text-gray-800">{intro.privacy}</p>
          </div>
        </div>

        <div className="mt-6">
          <Button size="lg" onClick={onClose}>
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
}
