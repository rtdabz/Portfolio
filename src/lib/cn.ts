type ClassDictionary = Record<string, boolean | null | undefined>;
export type ClassValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | ClassDictionary
  | ClassValue[];

function appendClass(value: ClassValue, classes: string[]): void {
  if (!value && value !== 0) {
    return;
  }

  if (typeof value === "string" || typeof value === "number") {
    const normalized = String(value).trim();
    if (normalized) {
      classes.push(normalized);
    }
    return;
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      appendClass(item, classes);
    }
    return;
  }

  if (typeof value === "object") {
    for (const [key, enabled] of Object.entries(value)) {
      if (enabled) {
        classes.push(key);
      }
    }
  }
}

/**
 * Composes conditional CSS class names into a single normalized string.
 */
export function cn(...inputs: ClassValue[]): string {
  const classes: string[] = [];
  for (const input of inputs) {
    appendClass(input, classes);
  }
  return classes.join(" ");
}
