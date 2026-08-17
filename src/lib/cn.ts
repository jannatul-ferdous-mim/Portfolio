type ClassValue = string | false | null | undefined;

/** Joins truthy class names. Deliberately tiny — no clsx/tailwind-merge dependency. */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
