// The slug of the single course to deploy at the site root, or null for the
// multi-course dev app (/:course routing). Set at build time via VITE_COURSE,
// e.g. `VITE_COURSE=burnout vite build` → served at /burnout/ with the course
// mounted at the root.
export const SINGLE_COURSE: string | null =
  typeof __SINGLE_COURSE__ !== "undefined" && __SINGLE_COURSE__
    ? __SINGLE_COURSE__
    : null;
