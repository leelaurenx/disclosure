import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Vendored from prosperhealth/core → packages/frontend/src/utils (cn).
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
