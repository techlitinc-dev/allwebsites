import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Resolve a public asset path so it works both at the domain root and when the
 * app is hosted in a subdirectory. Vite's `base: './'` means the built JS/CSS
 * are loaded relatively, but hard-coded leading-slash URLs would point at the
 * domain root and 404 under subdirectory hosting — prefix with BASE_URL.
 */
export function assetUrl(path: string) {
  const base = import.meta.env.BASE_URL || "/"
  if (/^https?:\/\//.test(path)) return path
  return path.startsWith("/") ? `${base.replace(/\/$/, "")}${path}` : path
}
