// Resolve a /public asset path against the Vite base URL so images work both at
// the dev root ("/") and under the GitHub Pages subpath ("/<repo>/"). Vite only
// rewrites asset paths in import statements, not runtime strings, so any image
// referenced by string (hero, thumbnails, logo) must go through this.
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
}
