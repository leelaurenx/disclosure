import { asset } from "../lib/asset";

// The bare root / unknown paths. Deliberately has no links to any course: each
// course is reached only by its own URL. At release a course is served from its
// own base URL, so real users never land here.
export function NotFound() {
  return (
    <div className="min-h-screen bg-eggshell">
      <nav className="border-b border-sand bg-eggshell">
        <div className="mx-auto flex h-12 w-full max-w-[1200px] items-center px-5 sm:h-16 sm:px-8">
          <img
            src={asset("/img/prosper-logo.png")}
            alt="Prosper Health"
            className="h-[18px] w-auto sm:h-5"
          />
        </div>
      </nav>
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="font-libre-caslon text-3xl text-black sm:text-4xl">
          Nothing here
        </h1>
        <p className="mt-3 text-[17px] leading-relaxed text-gray-800">
          Open the course link you were given to begin.
        </p>
      </main>
    </div>
  );
}
