// lib/utils.ts — utility helpers
// NOTE: ShadCN will auto-populate cn() here on first component install.
// Add any project-wide utilities below.

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
