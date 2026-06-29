// Re-export utilities for convenience
export { cn } from "@/lib/utils";

/**
 * Truncates a string to a given length and appends "..."
 */
export function truncate(str: string, length: number): string {
  return str.length > length ? str.slice(0, length) + "..." : str;
}

/**
 * Capitalizes the first letter of a string
 */
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
