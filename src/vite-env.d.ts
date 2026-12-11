/// <reference types="vite/client" />

// Injected by vite.config via `define`. When building a single-course
// deployment (e.g. VITE_COURSE=burnout), this holds that course slug and the
// app mounts that one course at the site root. Empty string ⇒ multi-course
// (dev) mode with /:course routing.
declare const __SINGLE_COURSE__: string;
