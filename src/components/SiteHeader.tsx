import { Link } from "react-router-dom";
import { useCourse } from "../content/CourseContext";
import { asset } from "../lib/asset";

// Prosper design-system NavHeader — "restricted" (EmptyNavHeader) variant
// (Figma Client-Experience node 11741:10977): the shared nav shell
// (border-b border-sand, eggshell bg, 64px tall) with only the logo — no nav
// tabs and no logout. The logo fits the Figma's 169×34 box (object-contain), so
// it renders ~169px wide × 20px tall. The inner container matches the page
// content width so the logo lines up with the article's left gutter. The logo
// links to the course's own entry point only — never to the other course.
export function SiteHeader() {
  const course = useCourse();
  return (
    <nav className="border-b border-sand bg-eggshell">
      <div className="mx-auto flex h-12 w-full max-w-[1200px] items-center px-5 sm:h-16 sm:px-8">
        <Link
          to={`/${course.slug}/day/1`}
          aria-label="Prosper Health"
          className="flex items-center"
        >
          <img
            src={asset("/img/prosper-logo.png")}
            alt="Prosper Health"
            className="h-[18px] w-auto sm:h-5"
          />
        </Link>
      </div>
    </nav>
  );
}
