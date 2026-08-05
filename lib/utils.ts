type ClassValue = string | false | null | undefined;

/**
 * Minimal class joiner. Deliberately not `clsx` + `tailwind-merge`: every
 * className in this project is authored here, so there are no conflicting
 * utility pairs to resolve and no reason to ship 8 kB to dedupe them.
 */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
