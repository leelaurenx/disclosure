import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Minimal local declaration so this Node-side config typechecks without pulling
// in @types/node just for one env read.
declare const process: { env: Record<string, string | undefined> };

// On GitHub Pages the app is served from a sub-path, so the production build
// needs that as its base. Each course is deployed to its own repo and served at
// /<course>/ (e.g. /burnout/), set via VITE_COURSE at build time; that same slug
// is injected as __SINGLE_COURSE__ so the app mounts that one course at the
// root. Without VITE_COURSE the build is the multi-course app. Dev stays at /.
export default defineConfig(({ command }) => {
  const course = process.env.VITE_COURSE?.trim() || "";
  const base =
    command === "build"
      ? course
        ? `/${course}/`
        : "/disclosure-course-prototype/"
      : "/";
  return {
    base,
    define: {
      __SINGLE_COURSE__: JSON.stringify(course),
    },
    plugins: [react()],
    server: {
      port: 5176,
    },
  };
});
