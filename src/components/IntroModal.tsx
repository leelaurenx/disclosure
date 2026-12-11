import * as React from "react";
import { X } from "lucide-react";
import { Button } from "../ds/Button";
import { setIntroSeen, useCourseState } from "../store/useCourseState";

// The course-intro pop-up shown the first time a client opens Day 1. Dismissed
// with Continue, the X, Escape or a click outside — and remembered so it only
// shows once.
export function IntroModal() {
  const { introSeen } = useCourseState();
  const [open, setOpen] = React.useState(!introSeen);

  function close() {
    setOpen(false);
    setIntroSeen();
  }

  React.useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    document.addEventListener("keydown", onKey);
    // Prevent the page behind the modal from scrolling while it's open.
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="intro-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={close}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full text-gray-700 transition-colors hover:bg-gray-100"
        >
          <X className="size-5" />
        </button>

        <h2
          id="intro-modal-title"
          className="pr-8 font-libre-caslon text-[28px] leading-tight text-black"
        >
          Welcome to the course
        </h2>

        <div className="mt-4 flex flex-col gap-3">
          <p className="text-base leading-[22px] text-black">
            Welcome to Prosper's 7-day course about disclosing autism. Thinking
            about telling people about your diagnosis can feel challenging - and
            that's normal! This course will help you think through when - and
            whether - to disclose.
          </p>
          <p className="text-base leading-[22px] text-black">
            Each day you'll get a short piece to read, plus an interactive
            activity to help you explore the topic. We'll also ask you one
            optional question. If you answer, you may see resources picked for
            you.
          </p>
          <div className="rounded-lg bg-honeydew p-4">
            <p className="text-sm leading-5 text-gray-800">
              Anything you type in this website stays on your device - it is
              never sent to Prosper. However, when you tap an answer button, we
              record which option you chose. This helps us understand how people
              use the course and what options are most valuable to clients.
            </p>
          </div>
        </div>

        <div className="mt-6">
          <Button size="lg" onClick={close}>
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
}
