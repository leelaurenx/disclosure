import * as React from "react";
import { Navigate, useParams } from "react-router-dom";
import { courseBySlug, type Course } from "./courses";
import { activateCourse } from "../store/useCourseState";

// Resolves the active course and makes it available via useCourse(), and the
// base path for in-app links via useCoursePath(). In the multi-course dev app
// the course comes from the `:course` URL segment and links are prefixed with
// `/<slug>`; in a single-course deployment a fixed `slug` is passed, the course
// is mounted at the site root, and links are root-relative (empty base path).
// Also points the localStorage-backed store at the course's namespace,
// synchronously, before children render — so answers stay isolated per course.
type CourseContextValue = { course: Course; basePath: string };
const CourseCtx = React.createContext<CourseContextValue | null>(null);

export function CourseProvider({
  slug: fixedSlug,
  children,
}: {
  slug?: string;
  children: React.ReactNode;
}) {
  const params = useParams();
  const slug = fixedSlug ?? params.course;
  const course = courseBySlug(slug);

  const storageKey = course?.storageKey;
  React.useMemo(() => {
    if (storageKey) activateCourse(storageKey);
  }, [storageKey]);

  // Keep the browser tab title in sync with the active course.
  const docTitle = course && `Prosper Health · ${course.home.title}`;
  React.useEffect(() => {
    if (docTitle) document.title = docTitle;
  }, [docTitle]);

  if (!course) return <Navigate to="/" replace />;

  const basePath = fixedSlug != null ? "" : `/${course.slug}`;

  return (
    <CourseCtx.Provider value={{ course, basePath }}>
      {children}
    </CourseCtx.Provider>
  );
}

function useCourseContext(): CourseContextValue {
  const ctx = React.useContext(CourseCtx);
  if (!ctx) {
    throw new Error("useCourse must be used within a CourseProvider");
  }
  return ctx;
}

export function useCourse(): Course {
  return useCourseContext().course;
}

/** In-app link prefix for the active course: `/<slug>` in the multi-course dev
 *  app, or `""` in a single-course deployment where the course is at the root. */
export function useCoursePath(): string {
  return useCourseContext().basePath;
}
